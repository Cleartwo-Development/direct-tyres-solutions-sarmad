import { MessageCircle, PhoneCall } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";

/** Full-width Call / WhatsApp bar pinned to the bottom of the phone screen. */
export default function StickyContactBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex gap-2 bg-primary-dark px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.35)] md:hidden"
      role="region"
      aria-label="Contact us"
    >
      <a
        href={PHONE_TEL}
        aria-label={`Call now on ${PHONE_DISPLAY}`}
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-secondary text-base font-bold text-primary active:bg-secondary-hover"
      >
        <PhoneCall className="h-5 w-5" fill="currentColor" strokeWidth={0} />
        Call Now
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] text-base font-bold text-white active:brightness-95"
      >
        <MessageCircle className="h-5 w-5" fill="currentColor" strokeWidth={0} />
        WhatsApp
      </a>
    </div>
  );
}
