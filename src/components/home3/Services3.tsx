import Link from "next/link";
import { CreditCard, Disc, Lock, RefreshCw, Wrench } from "lucide-react";
import { startingPrices } from "@/lib/contact";
import { services3 } from "@/lib/site-data3";

const icons = {
  disc: Disc,
  wrench: Wrench,
  refresh: RefreshCw,
  lock: Lock,
  card: CreditCard,
} as const;

// "from £XX" labels. They only render once a real price is set in lib/contact.ts.
const fromPrice: Record<string, string | null> = {
  "Mobile Tyre Fitting": startingPrices.tyre,
  "Tyre Replacement": startingPrices.tyre,
  "Puncture Repairs": startingPrices.puncture,
};

export default function Services3() {
  return (
    <section id="services" className="py-16 md:py-24 bg-primary-dark scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10 md:mb-14">
          <span className="text-secondary font-bold tracking-[0.15em] uppercase text-sm mb-3 block">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Professional Tyre Solutions Wherever You Are
          </h2>
          <span className="block w-16 h-1 bg-secondary rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services3.map((service) => {
            const is247 = service.icon === "24-7";
            const Icon = !is247 ? icons[service.icon as keyof typeof icons] : null;
            const href = "href" in service ? service.href : null;
            const price = fromPrice[service.title] ?? null;

            const card = (
              <>
                <span className="flex items-center justify-center w-16 h-16 rounded-full bg-accent mb-5 shrink-0">
                  {is247 ? (
                    <span className="text-white font-black text-sm leading-none">24/7</span>
                  ) : (
                    Icon && <Icon className="h-7 w-7 text-white" />
                  )}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
                {price && (
                  <p className="mt-3 text-sm font-bold text-secondary">from {price}</p>
                )}
                {href ? (
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-secondary">
                    View <span aria-hidden="true">→</span>
                  </span>
                ) : (
                  <span className="block w-10 h-1 bg-secondary rounded-full mt-5" />
                )}
              </>
            );

            const cardClass =
              "bg-primary/60 border border-white/10 rounded-2xl p-8 h-full flex flex-col items-center text-center transition-colors duration-300";

            return href ? (
              <Link
                key={service.title}
                href={href}
                className={`${cardClass} hover:border-secondary/60 focus-visible:border-secondary focus-visible:outline-none`}
              >
                {card}
              </Link>
            ) : (
              <div key={service.title} className={cardClass}>
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
