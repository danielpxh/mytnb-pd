import { Plug } from "lucide-react";

/**
 * Branded loader shown while switching between dashboard tabs. It replaces
 * the default blank screen with the app mark and an animated progress bar.
 */
export function RouteLoader({ message = "Loading…" }: { message?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] flex-1 items-center justify-center px-6 py-12"
    >
      <div className="w-full max-w-xs text-center">
        <div className="route-loader-mark mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 shadow-lg shadow-brand-600/25">
          <Plug className="h-7 w-7 text-white" />
        </div>
        <div className="mx-auto h-1.5 w-48 max-w-full overflow-hidden rounded-full bg-brand-100">
          <div className="h-full w-2/5 animate-[loading_1.2s_ease-in-out_infinite] rounded-full bg-brand-600" />
        </div>
        <p className="mt-4 text-sm text-slate-500">{message}</p>
        <span className="sr-only">Please wait</span>
      </div>
    </div>
  );
}
