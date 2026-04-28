"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#tjanster", label: "Tjänster" },
  { href: "#sa-gar-det-till", label: "Hur det fungerar" },
  { href: "#om-oss", label: "Om oss" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="text-xl font-bold text-primary">VVS</span>
          <span className="text-xl font-semibold text-foreground">Göteborg</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Huvudmeny" className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="tel:+46000000000"
          className={cn(buttonVariants({ size: "sm" }), "hidden gap-2 md:inline-flex")}
        >
          <Phone className="h-4 w-4" />
          Ring nu
        </a>

        {/* Mobile: hamburger + phone */}
        <div className="flex items-center gap-3 md:hidden">
          <a
            href="tel:+46000000000"
            aria-label="Ring oss"
            className={buttonVariants({ size: "sm", variant: "outline", className: "gap-1.5 px-3" })}
          >
            <Phone className="h-4 w-4" />
            <span className="sr-only">Ring nu</span>
          </a>

          <button
            type="button"
            aria-label={open ? "Stäng meny" : "Öppna meny"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border bg-background text-foreground transition hover:bg-muted"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Mobilmeny"
        className={cn(
          "absolute inset-x-0 top-full z-40 border-b bg-white shadow-lg transition-all duration-200 ease-out md:hidden",
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center rounded-lg px-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
            >
              {label}
            </Link>
          ))}

          <div className="mt-3 border-t pt-4">
            <a
              href="tel:+46000000000"
              onClick={() => setOpen(false)}
              className={buttonVariants({ className: "w-full gap-2 justify-center" })}
            >
              <Phone className="h-4 w-4" />
              Ring nu — 031 – 000 00 00
            </a>
          </div>
        </nav>
      </div>

      {/* Backdrop */}
      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-0 top-16 z-30 bg-black/20 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
