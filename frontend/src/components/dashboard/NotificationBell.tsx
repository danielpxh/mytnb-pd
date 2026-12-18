"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bell,
  BellRing,
  CircleAlert,
  FileText,
  GripVertical,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAccounts } from "@/hooks/useAccounts";
import { useMonthlyBills } from "@/hooks/useUsage";
import type { MonthlyBill } from "@/types";
import { cn, formatMYR, monthLabel } from "@/lib/utils";

const SEEN_KEY = "mytnb-pd-seen-notices";
const ALERTED_KEY = "mytnb-pd-alerted-notices";
const DUE_SOON_DAYS = 7;

interface Notice {
  id: string;
  tone: "urgent" | "warning" | "info";
  title: string;
  body: string;
}

function daysUntil(isoDate: string, today: Date): number {
  const due = new Date(`${isoDate}T00:00:00`);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((due.getTime() - start.getTime()) / 86_400_000);
}

/**
 * Notices are derived from bill data the dashboard already loads, so they
 * need no backend changes. A notice is about a specific bill, so it stays
 * stable across reloads and can be marked as read.
 */
export function buildNotices(bills: MonthlyBill[], today = new Date()): Notice[] {
  const notices: Notice[] = [];
  const sorted = [...bills].sort((a, b) => b.year * 100 + b.month - (a.year * 100 + a.month));

  for (const bill of sorted.filter((b) => b.payment_status === "unpaid" && b.due_date)) {
    const days = daysUntil(bill.due_date as string, today);
    const label = monthLabel(bill.year, bill.month);
    const amount = formatMYR(bill.amount_myr);
    if (days < 0) {
      notices.push({
        id: `overdue-${bill.year}-${bill.month}`,
        tone: "urgent",
        title: `${label} bill is overdue`,
        body: `${amount} was due ${Math.abs(days)} day(s) ago. Pay on myTNB.`,
      });
    } else if (days <= DUE_SOON_DAYS) {
      notices.push({
        id: `due-${bill.year}-${bill.month}`,
        tone: "warning",
        title: `${label} bill due ${days === 0 ? "today" : `in ${days} day(s)`}`,
        body: `${amount} is still unpaid.`,
      });
    }
  }

  const latest = sorted[0];
  if (latest) {
    notices.push({
      id: `bill-${latest.year}-${latest.month}-${latest.billing_no ?? "none"}`,
      tone: "info",
      title: `Latest bill: ${monthLabel(latest.year, latest.month)}`,
      body: `${formatMYR(latest.amount_myr)} · ${latest.payment_status}`,
    });
  }

  return notices;
}

function readList(key: string): string[] {
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? "[]") as string[];
  } catch {
    return [];
  }
}

const toneStyles = {
  urgent: "border-red-200 bg-red-50 text-red-800",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  info: "border-brand-100 bg-brand-50 text-brand-800",
} as const;

export function NotificationBell() {
  const { data: accounts = [] } = useAccounts();
  const accountNumber = accounts[0]?.account_number;
  const { data: bills = [] } = useMonthlyBills(accountNumber);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState<string[]>([]);
  const [desktopAlerts, setDesktopAlerts] = useState<NotificationPermission | "unsupported">("unsupported");
  const panelRef = useRef<HTMLDivElement>(null);

  const notices = useMemo(() => buildNotices(bills), [bills]);
  const unread = notices.filter((notice) => !seen.includes(notice.id));

  useEffect(() => {
    setSeen(readList(SEEN_KEY));
    if ("Notification" in window) setDesktopAlerts(Notification.permission);
  }, []);

  // Fire a desktop alert once per urgent or due-soon notice, if allowed.
  useEffect(() => {
    if (desktopAlerts !== "granted") return;
    const alerted = readList(ALERTED_KEY);
    for (const notice of notices) {
      if (notice.tone === "info" || alerted.includes(notice.id)) continue;
      new Notification(notice.title, { body: notice.body, tag: notice.id });
      alerted.push(notice.id);
    }
    window.localStorage.setItem(ALERTED_KEY, JSON.stringify(alerted));
  }, [notices, desktopAlerts]);

  useEffect(() => {
    if (!open) return;
    function handlePointer(event: MouseEvent) {
      if (!panelRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  // Dragging: the panel follows the pointer from its header, and is kept
  // inside the window so it cannot be dragged off-screen.
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);

  function startDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    // Let the close button receive its own click.
    if ((event.target as HTMLElement).closest("button")) return;
    dragRef.current = { px: event.clientX, py: event.clientY, ox: offset.x, oy: offset.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: React.PointerEvent<HTMLDivElement>) {
    const start = dragRef.current;
    const panel = panelRef.current?.querySelector<HTMLElement>('[role="dialog"]');
    if (!start || !panel) return;
    const rect = panel.getBoundingClientRect();
    let x = start.ox + event.clientX - start.px;
    let y = start.oy + event.clientY - start.py;
    // Keep at least 40px of the panel visible on every side.
    const baseLeft = rect.left - offset.x;
    const baseTop = rect.top - offset.y;
    x = Math.min(Math.max(x, 40 - baseLeft - rect.width), window.innerWidth - 40 - baseLeft);
    y = Math.min(Math.max(y, 40 - baseTop - rect.height), window.innerHeight - 40 - baseTop);
    setOffset({ x, y });
  }

  function endDrag() {
    dragRef.current = null;
  }

  function markAllRead() {
    const next = Array.from(new Set([...seen, ...notices.map((n) => n.id)]));
    setSeen(next);
    window.localStorage.setItem(SEEN_KEY, JSON.stringify(next));
  }

  async function enableDesktopAlerts() {
    if (!("Notification" in window)) return;
    const permission = await Notification.requestPermission();
    setDesktopAlerts(permission);
    if (permission === "granted") {
      toast.success("Desktop alerts are on for unpaid and due-soon bills.");
    } else {
      toast.info("Desktop alerts were not enabled. You can still see notices here.");
    }
  }

  return (
    <div ref={panelRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`Notifications${unread.length ? `, ${unread.length} unread` : ""}`}
        className="relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50"
      >
        {unread.length > 0 ? <BellRing className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
        {unread.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-semibold text-white">
            {unread.length}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Notifications"
          style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
          className="popup-enter fixed left-3 top-16 z-50 w-[min(22rem,calc(100vw-1.5rem))] rounded-xl border border-slate-200 bg-white p-3 shadow-xl xl:left-[300px] xl:top-5"
        >
          <div
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            title="Drag to move"
            className="mb-2 flex cursor-grab touch-none select-none items-center justify-between active:cursor-grabbing"
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-800">
              <GripVertical className="h-4 w-4 text-slate-400" aria-hidden="true" />
              Notifications
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close notifications"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {notices.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              Nothing needs your attention right now.
            </p>
          ) : (
            <ul className="max-h-80 space-y-2 overflow-y-auto">
              {notices.map((notice) => (
                <li
                  key={notice.id}
                  className={cn(
                    "rounded-lg border p-3 text-sm",
                    toneStyles[notice.tone],
                    seen.includes(notice.id) && "opacity-70",
                  )}
                >
                  <p className="flex items-start gap-2 font-semibold">
                    {notice.tone === "info" ? (
                      <FileText className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    {notice.title}
                  </p>
                  <p className="mt-1 pl-6 text-xs">{notice.body}</p>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3 text-sm">
            {unread.length > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="min-h-10 rounded-lg px-3 font-medium text-brand-700 hover:bg-brand-50"
              >
                Mark all as read
              </button>
            )}
            {desktopAlerts === "default" && (
              <button
                type="button"
                onClick={enableDesktopAlerts}
                className="min-h-10 rounded-lg border border-slate-200 px-3 font-medium text-slate-700 hover:bg-slate-50"
              >
                Turn on desktop alerts
              </button>
            )}
            {desktopAlerts === "denied" && (
              <p className="text-xs text-slate-500">
                Desktop alerts are blocked in this browser’s site settings.
              </p>
            )}
            <Link
              href="/bills"
              onClick={() => setOpen(false)}
              className="min-h-10 rounded-lg px-3 py-2 text-center font-medium text-slate-600 hover:bg-slate-50"
            >
              View bill history
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
