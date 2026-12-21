import { MessageCircle, PhoneCall } from "lucide-react";
import { ARRIVAL_TIME, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";

/** Navy "Call us" band shown at the bottom of every page, just above the footer. */
export default function NavyCallBand() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t-4 border-secondary bg-primary px-4 py-10 text-white md:px-8 md:py-12"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <h2 className="font-heading text-2xl font-black leading-tight md:text-3xl">
            Stuck right now? We can be with you in{" "}
            <span className="text-secondary">{ARRIVAL_TIME}</span>.
          </h2>
          <p className="mt-2 text-sm text-gray-300 md:text-base">
            Call or WhatsApp, we answer 24/7.
          </p>
        </div>
        <div className="grid w-full max-w-md grid-cols-2 gap-3 md:w-auto md:max-w-none md:flex md:gap-4">
          <div className="flex flex-col gap-1.5">
            <a
              href={PHONE_TEL}
              aria-label={`Call now on ${PHONE_DISPLAY}`}
              className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-secondary px-4 text-sm font-bold text-primary shadow-lg transition-colors hover:bg-secondary-hover md:px-8 md:text-base"
            >
              <PhoneCall className="h-5 w-5 shrink-0" fill="currentColor" strokeWidth={0} />
              <span className="whitespace-nowrap">Call Now</span>
            </a>
            <span className="text-center text-[11px] text-gray-300 md:text-xs">Answered 24/7</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-bold text-white shadow-lg transition-all hover:brightness-95 md:px-8 md:text-base"
            >
              <MessageCircle className="h-5 w-5 shrink-0" fill="currentColor" strokeWidth={0} />
              <span className="whitespace-nowrap">WhatsApp</span>
            </a>
            <span className="text-center text-[11px] text-gray-300 md:text-xs">
              Send a photo &amp; your location
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
