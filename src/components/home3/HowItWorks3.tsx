import { ARRIVAL_TIME_SHORT } from "@/lib/contact";

const steps = [
  { title: "Call or WhatsApp", text: "Tell us where you are and what happened." },
  { title: "We confirm tyre & price", text: "You know the cost before we send a van." },
  { title: `Van arrives in ${ARRIVAL_TIME_SHORT}`, text: "Fully equipped, at your home, work or roadside." },
  { title: "Fitted, pay by card", text: "Done on the spot, then you're back on the road." },
] as const;

export default function HowItWorks3() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-primary scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10 md:mb-14">
          <span className="text-secondary font-bold tracking-[0.15em] uppercase text-sm mb-3 block">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Back on the Road in 4 Simple Steps
          </h2>
          <span className="block w-16 h-1 bg-secondary rounded-full mx-auto mt-4" />
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex items-start gap-4 rounded-2xl border border-white/10 bg-primary-dark/60 p-5 md:flex-col md:items-center md:p-8 md:text-center"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-xl font-black text-primary">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-400">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
