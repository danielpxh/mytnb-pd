"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { sendContact } from "@/lib/api";

const CONTACT_EMAIL = "mytnbpd.danielpoh@proton.me";
const MESSAGE_MAX = 2000;

const emptyForm = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Mirrors the backend rules so people see a clear message before sending.
function validate(form: typeof emptyForm): string {
  if (form.subject.trim().length < 3) return "Subject needs at least 3 characters.";
  if (form.message.trim().length < 10) return "Message needs at least 10 characters.";
  if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
    return "Enter a valid email address, or leave it empty.";
  }
  return "";
}

export default function ContactPage() {
  const [form, setForm] = useState(emptyForm);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function update(field: keyof typeof emptyForm) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((current) => ({ ...current, [field]: event.target.value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const problem = validate(form);
    if (problem) {
      setError(problem);
      return;
    }
    setSubmitting(true);
    try {
      await sendContact({ ...form, website: honeypot });
      setSent(true);
      setForm(emptyForm);
      toast.success("Thanks. Your message has been sent.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not send your message.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-4 sm:p-6">
      <Link href="/" className="inline-flex min-h-10 items-center text-sm font-medium text-brand-700 hover:text-brand-800">← Back to dashboard</Link>
      <header className="space-y-1">
        <h1 className="text-xl font-bold text-slate-900">Contact</h1>
        <p className="text-sm text-slate-500">
          Report a bug, suggest a feature or ask about the app. For billing or
          account problems, contact myTNB directly.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6" noValidate>
        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {sent && !error && (
          <div role="status" className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
            Your message was sent. You can send another below.
          </div>
        )}

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-slate-700">Name (optional)</span>
          <input className={inputClass} value={form.name} onChange={update("name")} maxLength={100} autoComplete="name" />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-slate-700">Your email (optional, so we can reply)</span>
          <input type="email" className={inputClass} value={form.email} onChange={update("email")} maxLength={254} autoComplete="email" placeholder="you@example.com" />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-slate-700">Subject</span>
          <input required className={inputClass} value={form.subject} onChange={update("subject")} maxLength={150} placeholder="For example: Bill page shows wrong amount" />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-slate-700">Message</span>
          <textarea
            required
            rows={6}
            className={inputClass}
            value={form.message}
            onChange={update("message")}
            maxLength={MESSAGE_MAX}
            placeholder="Tell us what happened or what you would like to see. Please don't include your myTNB password."
          />
          <span className="block text-right text-xs text-slate-400">
            {form.message.length}/{MESSAGE_MAX}
          </span>
        </label>

        {/* Honeypot: hidden from people, filled in by most bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
          </label>
        </div>

        <div className="space-y-3">
          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-6"
          >
            {submitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {submitting ? "Sending…" : "Send message"}
          </button>
          <p className="text-xs text-slate-500">
            Messages go to {CONTACT_EMAIL}. We use your name and email only to
            reply to you, and we do not add you to any list. See the{" "}
            <a href="/privacy" className="font-medium text-brand-700 underline">Privacy Policy</a>.
          </p>
        </div>
      </form>
    </div>
  );
}
