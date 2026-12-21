// Single source of truth for contact details and the headline trust numbers.
// Change a value here and every new conversion element updates with it.
export const PHONE_DISPLAY = "07955 266 077";
export const PHONE_TEL = "tel:07955266077";
export const WHATSAPP_URL = "https://wa.me/447955266077";

export const GOOGLE_RATING = "4.8";
export const GOOGLE_REVIEW_COUNT = "244";
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=direct+tyre+solutions+reviews&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95cyOqJl1tDKKUNL2tO6FMRWy0utatnihQs3ThdGerFL2eQXlc7kGxV9uS1oxxZMT55UA_AprbDN2Vjs-SXrIbVEGdbJ8UDlFhfTj7SgyBjbygYoKNPw%3D%3D";

// Typical arrival window used in all new callouts.
export const ARRIVAL_TIME = "20–30 minutes";
export const ARRIVAL_TIME_SHORT = "20–30 min";

// "From" prices. Left null until the real figures are supplied; any component that
// reads these only renders its price line/label once the value is set.
export const startingPrices: { tyre: string | null; puncture: string | null } = {
  tyre: null, // e.g. "£55"
  puncture: null, // e.g. "£25"
};
