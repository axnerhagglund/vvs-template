"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="kontakt" className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left: info */}
          <div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Kontakta oss
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Berätta vad du behöver hjälp med — vi återkommer snabbt med en
              tydlig prisbild och förslag på tid.
            </p>

            <div className="flex flex-col gap-5">
              <a
                href="tel:+46000000000"
                className="group flex items-center gap-4 text-foreground"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 transition group-hover:bg-primary/20">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Telefon</p>
                  <p className="font-semibold">031 – 000 00 00</p>
                </div>
              </a>

              <a
                href="mailto:info@vvsgoteborg.se"
                className="group flex items-center gap-4 text-foreground"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 transition group-hover:bg-primary/20">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">E-post</p>
                  <p className="font-semibold">info@vvsgoteborg.se</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Område</p>
                  <p className="font-semibold">Göteborg med omnejd</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            {submitted ? (
              <div role="status" aria-live="polite" className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Send className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Tack för ditt meddelande!</h3>
                <p className="text-muted-foreground">
                  Vi återkommer till dig inom kort med en tydlig prisbild.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="namn" className="text-sm font-medium">Namn</label>
                    <input
                      id="namn"
                      required
                      type="text"
                      placeholder="Anna Andersson"
                      className="rounded-lg border bg-background px-4 py-2.5 text-sm outline-none ring-primary/50 transition focus:ring-2"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="telefon" className="text-sm font-medium">Telefon</label>
                    <input
                      id="telefon"
                      required
                      type="tel"
                      placeholder="070-000 00 00"
                      className="rounded-lg border bg-background px-4 py-2.5 text-sm outline-none ring-primary/50 transition focus:ring-2"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="epost" className="text-sm font-medium">E-post</label>
                  <input
                    id="epost"
                    type="email"
                    placeholder="anna@exempel.se"
                    className="rounded-lg border bg-background px-4 py-2.5 text-sm outline-none ring-primary/50 transition focus:ring-2"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="tjanst" className="text-sm font-medium">Vad behöver du hjälp med?</label>
                  <select
                    id="tjanst"
                    className="rounded-lg border bg-background px-4 py-2.5 text-sm outline-none ring-primary/50 transition focus:ring-2"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Välj tjänst...
                    </option>
                    <option>Byte av blandare</option>
                    <option>Toalettbyte inkl. montering</option>
                    <option>Service & felsökning hemma</option>
                    <option>Annat</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="meddelande" className="text-sm font-medium">Beskriv problemet kort</label>
                  <textarea
                    id="meddelande"
                    rows={4}
                    placeholder="T.ex. blandaren i badrummet droppar, vill byta toalett..."
                    className="rounded-lg border bg-background px-4 py-2.5 text-sm outline-none ring-primary/50 transition focus:ring-2 resize-none"
                  />
                </div>

                <Button type="submit" className="gap-2">
                  <Send className="h-4 w-4" />
                  Skicka förfrågan
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
