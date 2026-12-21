import { MessageCircle, PhoneCall } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";

type Variant = "home" | "service";

const styles: Record<Variant, { call: string; wa: string; note: string }> = {
  home: {
    call: "bg-secondary text-primary hover:bg-secondary-hover",
    wa: "border-2 border-secondary text-secondary hover:bg-secondary hover:text-primary",
    note: "text-gray-300",
  },
  service: {
    call: "bg-svc-yellow text-svc-deep hover:brightness-95",
    wa: "border-2 border-svc-yellow text-svc-yellow hover:bg-svc-yellow hover:text-svc-deep",
    note: "opacity-80",
  },
};

/**
 * Call + WhatsApp buttons with a small caption under each.
 * Side by side on phones so both sit on the first screen; the number is shown from `sm` up.
 */
export default function HeroCtas({
  variant = "home",
  whatsappNote = "Send a photo & your location",
}: {
  variant?: Variant;
  whatsappNote?: string;
}) {
  const s = styles[variant];
  return (
    <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
      <div className="flex flex-col gap-1.5 sm:items-start">
        <a
          href={PHONE_TEL}
          aria-label={`Call now on ${PHONE_DISPLAY}`}
          className={`flex min-h-12 items-center sm:min-h-14 justify-center gap-2 rounded-full px-4 text-sm font-bold shadow-lg transition-colors sm:px-8 sm:text-base ${s.call}`}
        >
          <PhoneCall className="h-5 w-5 shrink-0" fill="currentColor" strokeWidth={0} />
          <span className="whitespace-nowrap">
            CALL NOW<span className="hidden sm:inline">: {PHONE_DISPLAY}</span>
          </span>
        </a>
        <span className={`text-center text-[11px] leading-tight sm:text-left sm:text-xs ${s.note}`}>
          Answered 24/7
        </span>
      </div>
      <div className="flex flex-col gap-1.5 sm:items-start">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex min-h-12 items-center sm:min-h-14 justify-center gap-2 rounded-full px-4 text-sm font-bold transition-all sm:px-8 sm:text-base ${s.wa}`}
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span className="whitespace-nowrap">WhatsApp Us</span>
        </a>
        <span className={`text-center text-[11px] leading-tight sm:text-left sm:text-xs ${s.note}`}>
          {whatsappNote}
        </span>
      </div>
    </div>
  );
}
