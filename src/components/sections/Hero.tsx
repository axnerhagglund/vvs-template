import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Phone, CalendarCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50 py-20 md:py-28">
      {/* Subtle background decoration */}
      <div
        aria-hidden
        className="absolute -top-24 right-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-blue-100/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <Badge variant="secondary" className="mb-6 text-xs font-medium uppercase tracking-wide">
          Snabb och prisvärd VVS-hjälp i Göteborg
        </Badge>

        <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Snabb och prisvärd{" "}
          <span className="text-primary">VVS-hjälp</span>
          <br className="hidden sm:block" /> i Göteborg
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Vi installerar och byter blandare och toaletter för privatpersoner —
          med snabb bokning, tydligt pris och tryggt utfört arbete.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#kontakt"
            className={buttonVariants({ size: "lg", className: "gap-2 px-8 text-base shadow-md" })}
          >
            <CalendarCheck className="h-5 w-5" />
            Boka tid
          </Link>
          <a
            href="tel:+46000000000"
            className={buttonVariants({ variant: "outline", size: "lg", className: "gap-2 px-8 text-base" })}
          >
            <Phone className="h-5 w-5" />
            Ring nu
          </a>
        </div>

        {/* Trust row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          {[
            "Tydlig offert",
            "Snabb återkoppling",
            "Professionell installation",
          ].map((item) => (
            <span key={item} className="flex items-center gap-1.5">
              <CheckCircle className="h-4 w-4 text-primary" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
