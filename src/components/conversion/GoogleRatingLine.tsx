import { Star } from "lucide-react";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEWS_URL } from "@/lib/contact";

/** "★★★★★ 4.8 on Google · 244 reviews" — links to the Google reviews. */
export default function GoogleRatingLine({ className = "" }: { className?: string }) {
  return (
    <a
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex w-fit flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-gray-200 ${className}`}
    >
      <span className="flex text-secondary" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
        ))}
      </span>
      <span className="font-bold text-white">{GOOGLE_RATING} on Google</span>
      <span className="text-gray-400">· {GOOGLE_REVIEW_COUNT} reviews</span>
    </a>
  );
}
