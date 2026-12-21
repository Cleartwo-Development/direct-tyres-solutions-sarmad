import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";

/** Drop-in WhatsApp button for the area-page heroes; pass the surrounding button's classes. */
export default function WhatsAppLink({
  className = "",
  label = "WhatsApp Us",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${/(^|\s)gap-/.test(className) ? "" : "gap-2"} ${className}`.trim()}>
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="whitespace-nowrap">{label}</span>
    </a>
  );
}
