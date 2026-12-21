import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";

/** Thin yellow tap-to-call bar fixed at the very top of every page. */
export default function EmergencyBar() {
  return (
    <a
      href={PHONE_TEL}
      aria-label={`Flat tyre or blowout? Tap to call now on ${PHONE_DISPLAY}`}
      className="fixed inset-x-0 top-0 z-[60] flex h-8 items-center justify-center gap-1.5 whitespace-nowrap bg-secondary px-2 text-center text-[11px] font-bold leading-none text-primary-dark min-[390px]:text-xs sm:text-[13px]"
    >
      <span aria-hidden="true">🚨</span>
      <span>
        Flat tyre or blowout? Tap to call now · {PHONE_DISPLAY}
      </span>
    </a>
  );
}
