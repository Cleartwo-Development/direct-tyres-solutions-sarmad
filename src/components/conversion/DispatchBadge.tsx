import type { ReactNode } from "react";

/**
 * Live-dispatch pill with a slowly pulsing green dot.
 * This is the ONLY blinking element allowed in a hero (rule: one slow pulse on screen at a time).
 */
export default function DispatchBadge({
  children = "Immediate dispatch · Fitters on call 24/7",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 sm:text-sm ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 [animation-duration:2.6s] motion-reduce:animate-none" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </span>
      <span>{children}</span>
    </span>
  );
}
