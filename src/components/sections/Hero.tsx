import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CheckCircle, Phone, CalendarCheck } from "lucide-react";

const trustItems = [
  "Tydlig offert",
  "Snabb återkoppling",
  "Professionell installation",
];

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden flex items-center">
      {/* Background image */}
      <Image
        src="/hero-bathroom.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Dark gradient overlay — ensures WCAG 4.5:1 contrast on text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/70 to-slate-800/50"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            Snabb och prisvärd
            <br /><span className="text-sky-300">VVS-hjälp</span> i Göteborg
          </h1>

          <p className="mb-10 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
            Vi installerar och byter blandare och toaletter för
            privatpersoner — med snabb bokning, tydligt pris och tryggt
            utfört arbete.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#kontakt"
              className={buttonVariants({
                size: "lg",
                className: "gap-2 px-8 text-base shadow-lg",
              })}
            >
              <CalendarCheck className="h-5 w-5" />
              Boka tid
            </Link>
            <a
              href="tel:+46000000000"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "gap-2 border-white/30 bg-white/10 px-8 text-base text-white backdrop-blur-sm hover:bg-white/20 hover:text-white",
              })}
            >
              <Phone className="h-5 w-5" />
              Ring nu
            </a>
          </div>

          {/* Trust row */}
          <div className="mt-10 flex flex-wrap gap-5 text-sm text-white/70">
            {trustItems.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-sky-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
