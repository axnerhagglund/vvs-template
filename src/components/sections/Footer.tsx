import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="mb-2 text-lg font-bold text-white">VVS Göteborg</p>
            <p className="text-sm leading-relaxed">
              Snabb och prisvärd VVS-hjälp för privatpersoner i Göteborg.
            </p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-white">Tjänster</p>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link href="#tjanster" className="transition hover:text-white">
                  Byte av blandare
                </Link>
              </li>
              <li>
                <Link href="#tjanster" className="transition hover:text-white">
                  Toalettbyte inkl. montering
                </Link>
              </li>
              <li>
                <Link href="#tjanster" className="transition hover:text-white">
                  Service &amp; felsökning
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-white">Kontakt</p>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a href="tel:+46000000000" className="transition hover:text-white">
                  031 – 000 00 00
                </a>
              </li>
              <li>
                <a href="mailto:info@vvsgoteborg.se" className="transition hover:text-white">
                  info@vvsgoteborg.se
                </a>
              </li>
              <li>Göteborg med omnejd</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} VVS Göteborg. Alla rättigheter förbehålls.
        </div>
      </div>
    </footer>
  );
}
