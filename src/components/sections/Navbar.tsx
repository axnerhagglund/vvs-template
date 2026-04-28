import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary">VVS</span>
          <span className="text-xl font-semibold text-foreground">Göteborg</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="#tjanster" className="text-muted-foreground transition-colors hover:text-foreground">
            Tjänster
          </Link>
          <Link href="#sa-gar-det-till" className="text-muted-foreground transition-colors hover:text-foreground">
            Hur det fungerar
          </Link>
          <Link href="#om-oss" className="text-muted-foreground transition-colors hover:text-foreground">
            Om oss
          </Link>
        </nav>

        <a
          href="tel:+46000000000"
          className={buttonVariants({ size: "sm", className: "gap-2" })}
        >
          <Phone className="h-4 w-4" />
          Ring nu
        </a>
      </div>
    </header>
  );
}
