import Link from "next/link";
import { MapPin } from "lucide-react";
import { locationAreas, locationAreasMain } from "@/lib/locations-data";

export default function Areas3() {
  return (
    <section id="areas" className="py-16 md:py-24 bg-primary-dark scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
          <span className="text-secondary font-bold tracking-[0.15em] uppercase text-sm mb-3 block">
            Areas We Cover
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Fitters on Call Across Greater Manchester &amp; Beyond
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Greater Manchester, Cheshire, Lancashire and West Yorkshire. Pick your town to see how
            quickly we can reach you.
          </p>
        </div>

        <ul className="flex flex-wrap justify-center gap-3">
          {locationAreasMain.map((area) => (
            <li key={area.slug}>
              <Link
                href={area.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-primary/60 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-secondary hover:text-secondary"
              >
                <MapPin className="h-4 w-4 text-secondary" />
                {area.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <Link
            href="/areas-we-cover"
            className="inline-flex items-center gap-1 font-bold text-secondary hover:underline"
          >
            See all {locationAreas.length} areas we cover <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
