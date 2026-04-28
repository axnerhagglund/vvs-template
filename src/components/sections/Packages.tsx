import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle, Wrench, Toilet, Settings } from "lucide-react";

const packages = [
  {
    icon: Wrench,
    title: "Byte av blandare",
    items: [
      "Demontering av befintlig blandare",
      "Montering av ny blandare",
      "Kontroll av täthet och funktion",
      "Kort genomgång med kund efter installation",
    ],
    cta: "Boka blandarbyte",
    href: "#kontakt",
    highlight: false,
  },
  {
    icon: Toilet,
    title: "Toalettbyte inkl. montering",
    items: [
      "Demontering av gammal toalett",
      "Montering och injustering av ny toalett",
      "Täthetskontroll och funktionstest",
      "Rent och snyggt lämnat efter utfört jobb",
    ],
    cta: "Boka toalettbyte",
    href: "#kontakt",
    highlight: true,
  },
  {
    icon: Settings,
    title: "Service & felsökning hemma",
    items: [
      "Felsökning av enklare VVS-problem",
      "Mindre justeringar och reparationer",
      "Rekommendation för åtgärd och kostnad",
      "Förslag på nästa steg direkt på plats",
    ],
    cta: "Boka servicebesök",
    href: "#kontakt",
    highlight: false,
  },
];

export default function Packages() {
  return (
    <section id="tjanster" className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Våra tjänster i Göteborg
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Vi hjälper dig med det vanligaste i badrummet och köket. Snabbt,
            noggrant och till ett tydligt pris.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {packages.map(({ icon: Icon, title, items, cta, href, highlight }) => (
            <div
              key={title}
              className={cn(
                "relative flex flex-col rounded-2xl border p-8 transition-shadow hover:shadow-lg",
                highlight
                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                  : "bg-white"
              )}
            >
              {highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-4 py-0.5 text-xs font-semibold text-amber-900">
                  Mest bokad
                </span>
              )}
              <div
                className={cn(
                  "mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl",
                  highlight ? "bg-white/20" : "bg-primary/10"
                )}
              >
                <Icon className={cn("h-6 w-6", highlight ? "text-white" : "text-primary")} />
              </div>
              <h3 className="mb-5 text-xl font-bold">{title}</h3>
              <ul className="mb-8 flex flex-1 flex-col gap-3">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        highlight ? "text-white/80" : "text-primary"
                      )}
                    />
                    <span className={cn(highlight ? "text-white/90" : "text-muted-foreground")}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href={href}
                className={buttonVariants({
                  variant: highlight ? "secondary" : "default",
                  className: "w-full justify-center",
                })}
              >
                {cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
