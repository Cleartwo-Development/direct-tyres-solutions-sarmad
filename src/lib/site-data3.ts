export const siteConfig3 = {
  name: "Direct Tyre Solutions",
  phone: "07955 266 077",
  logo: "/direct-tyre-solutions-logo-wordmark.webp",
  logoWidth: 1047,
  logoHeight: 523,
};

export const navLinks3 = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Why Choose Us", href: "/#trust" },
  { label: "Areas We Cover", href: "/areas-we-cover" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/contact" },
] as const;

export const heroChecklist3 = [
  "24/7 Emergency Call Outs",
  "We Come To You",
  "Fast 20–30 Min Response",
  "Card Payments Accepted",
] as const;

export const trustBar3 = [
  {
    icon: "shield",
    title: "Fully Insured",
    description: "For your peace of mind",
  },
  {
    icon: "user-check",
    title: "Certified Technicians",
    description: "Skilled & experienced experts",
  },
  {
    icon: "timer",
    title: "Fast Response",
    description: "20–30 Min average response",
  },
  {
    icon: "star",
    title: "Trusted Service",
    description: "4.8★ from 244 Google reviews",
  },
] as const;

export const services3 = [
  {
    icon: "disc",
    title: "Mobile Tyre Fitting",
    href: "/services",
    description: "We come to you. Fast, efficient tyre fitting at your home, work or roadside.",
  },
  {
    icon: "wrench",
    title: "Puncture Repairs",
    href: "/services/tyre-puncture-repair",
    description: "Quick, reliable puncture repairs to get you back on the road safely.",
  },
  {
    icon: "refresh",
    title: "Tyre Replacement",
    href: "/services/tyre-replacement",
    description: "Wide range of premium brands at competitive prices. Fitted on-site.",
  },
  {
    icon: "24-7",
    title: "Emergency Call Outs",
    href: "/services/emergency-tyre-fitting",
    description: "24/7 emergency tyre assistance when you need it most.",
  },
  {
    icon: "lock",
    title: "Locking Wheel Nut Removal",
    href: "/services/locking-wheel-nut-removal",
    description: "Safe removal of locking wheel nuts without damage.",
  },
  {
    icon: "card",
    title: "Card Payments Accepted",
    description: "We accept all major cards for your convenience.",
  },
] as const;

// Real Google reviews, copied verbatim from the Google Business Profile on 21 Dec 2026.
// "date" is the month the review was posted (Google only shows "x weeks ago").
export const testimonials3 = [
  {
    quote:
      "2 flat tyres on on Sunday! Direct tyre solutions were fabulous, from the phone and having the repairs done roadside 90 mins! Adam was friendly , helpful , quick and knew what he was doing. So thanks Adam. Will definitely use again and free air freshners for all our cars. Would recommend for fast, professional and reasonably priced service.",
    name: "Evie Bolton",
    date: "December 2026",
  },
  {
    quote:
      "Brilliant service! Great customer service on the phone; they were helpful and got my booking sorted very quickly. Adam was great when he arrived. On time, really helpful and did a brilliant job. He checked all my tyres and gave.great advice. Really impressed \u{1F44F}",
    name: "Gemma Cuff",
    date: "November 2026",
  },
  {
    quote:
      "Very happy customer! Zak from direct tyre solutions came to my rescue within 45 mins of me ringing. Super quick service and such a friendly young man. Thank you Zak! Your 5* \u2B50\uFE0F",
    name: "Kirsty Davenport",
    date: "November 2026",
  },
  {
    quote:
      "Very easy to contact and book, excellent communication throughout as kept me updated on ETA. Really friendly and efficient service from the whole team. Very impressed.",
    name: "Paul Fay",
    date: "November 2026",
  },
] as const;

export const footerLinks3 = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Services", href: "/services" },
    { label: "Why Choose Us", href: "/#trust" },
    { label: "Areas We Cover", href: "/areas-we-cover" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Contact", href: "/contact" },
  ],
  services: services3.map((s) => s.title),
};
