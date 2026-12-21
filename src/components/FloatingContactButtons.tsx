import { MessageCircle, PhoneCall } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";

/** Desktop-only floating buttons. On phones the full-width sticky bar is used instead. */
export default function FloatingContactButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-50 hidden flex-col items-end gap-3 md:flex">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
      >
        <MessageCircle className="h-7 w-7" fill="currentColor" strokeWidth={0} />
      </a>
      <a
        href={PHONE_TEL}
        aria-label={`Call ${PHONE_DISPLAY} — 24/7`}
        className="flex h-14 items-center gap-2.5 rounded-full bg-secondary px-6 text-base font-bold text-primary shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        <PhoneCall className="h-5 w-5" fill="currentColor" strokeWidth={0} />
        <span className="whitespace-nowrap">24/7 Call {PHONE_DISPLAY}</span>
      </a>
    </div>
  );
}
