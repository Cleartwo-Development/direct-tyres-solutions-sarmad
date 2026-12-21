/**
 * One-line caption for the area-page heroes, shown right under the Call + WhatsApp buttons.
 * Alignment is inherited unless a class (e.g. text-center) is passed.
 */
export default function HeroCaptions({ className = "" }: { className?: string }) {
  return (
    <p className={`mt-3 text-xs leading-snug text-gray-300 ${className}`.trim()}>
      <span className="font-semibold text-white">Call:</span> answered 24/7
      <span aria-hidden="true"> · </span>
      <span className="font-semibold text-white">WhatsApp:</span> send a photo &amp; your location
    </p>
  );
}
