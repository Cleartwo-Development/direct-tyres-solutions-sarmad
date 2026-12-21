import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import DispatchBadge from "@/components/conversion/DispatchBadge";
import GoogleRatingLine from "@/components/conversion/GoogleRatingLine";
import HeroCtas from "@/components/conversion/HeroCtas";
import { ARRIVAL_TIME, startingPrices } from "@/lib/contact";
import { heroChecklist3 } from "@/lib/site-data3";
import { heroFleetImage } from "@/lib/site-data-v2";

export default function Hero3() {
  const { tyre, puncture } = startingPrices;
  const showPrices = Boolean(tyre && puncture);

  return (
    <section className="relative flex items-center overflow-hidden pt-20 md:min-h-[90vh]">
      <div className="absolute inset-0 z-0">
        <Image
          alt="Direct Tyre Solutions fleet of mobile tyre-fitting vans outside the depot at dusk"
          src={heroFleetImage}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/80 to-primary-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-transparent to-primary-dark/40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-5 md:px-8 md:py-16">
        <div className="flex max-w-2xl flex-col gap-3 md:gap-5">
          <DispatchBadge />
          <GoogleRatingLine />

          <h1 className="font-heading text-[7.2vw] font-black uppercase leading-[1.08] tracking-tight text-white whitespace-nowrap sm:text-4xl md:text-5xl lg:text-6xl">
            Flat tyre? Puncture?
            <br />
            <span className="text-secondary">We come to you, 24/7.</span>
          </h1>

          <p className="max-w-xl text-[15px] leading-snug text-gray-200 md:text-xl md:leading-relaxed md:text-gray-300">
            Home, work or roadside in Manchester &amp; nearby areas. Usually with you in{" "}
            <span className="whitespace-nowrap font-semibold text-white">{ARRIVAL_TIME}</span>.
          </p>

          {showPrices && (
            <p className="text-sm font-semibold text-white md:text-base">
              Tyres from <span className="text-secondary">{tyre}</span> fitted · Puncture repair from{" "}
              <span className="text-secondary">{puncture}</span>
            </p>
          )}

          <ul className="hidden grid-cols-2 gap-x-6 gap-y-3 md:grid">
            {heroChecklist3.map((item) => (
              <li key={item} className="flex items-center gap-2.5 font-medium text-white">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-secondary"
                  fill="currentColor"
                  stroke="var(--color-primary-dark)"
                />
                {item}
              </li>
            ))}
          </ul>

          <HeroCtas variant="home" whatsappNote="Send a photo, get a quote in minutes" />

          <p className="text-xs font-semibold text-gray-200 md:text-sm">
            Fast response · Upfront pricing · No obligation
          </p>

          <p className="text-xs text-gray-400 md:text-sm">
            Our own vans, no middlemen · 30+ year family business · Card payments
          </p>
        </div>
      </div>
    </section>
  );
}
