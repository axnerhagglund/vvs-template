import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CalendarCheck } from "lucide-react";

const steps = [
  {
    step: "1",
    title: "Kontakta oss",
    text: "Ring eller skicka ett meddelande via formuläret. Vi svarar snabbt.",
  },
  {
    step: "2",
    title: "Tydlig prisbild",
    text: "Du får en klar offert och förslag på tid som passar din vardag.",
  },
  {
    step: "3",
    title: "Vi utför jobbet",
    text: "Vi dyker upp i tid, arbetar noggrant och lämnar snyggt efter oss.",
  },
];

export default function HowItWorks() {
  return (
    <section id="sa-gar-det-till" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Så enkelt är det att boka
          </h2>
          <p className="text-lg text-muted-foreground">
            Tre steg separerar dig från ett fungerande badrum eller kök.
          </p>
        </div>

        <div className="relative grid gap-8 sm:grid-cols-3">
          {/* Connecting line (decorative) */}
          <div
            aria-hidden
            className="absolute top-8 hidden h-px w-full bg-border sm:block"
          />

          {steps.map(({ step, title, text }) => (
            <div key={step} className="relative z-10 flex flex-col items-center text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border-4 border-background bg-primary text-2xl font-extrabold text-primary-foreground shadow-sm">
                {step}
              </div>
              <h3 className="mb-2 text-lg font-semibold">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="#kontakt"
            className={buttonVariants({ size: "lg", className: "gap-2 px-10 shadow-md" })}
          >
            <CalendarCheck className="h-5 w-5" />
            Boka din tid idag
          </Link>
        </div>
      </div>
    </section>
  );
}
