import { Zap, MessageSquare, ShieldCheck } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Snabb återkoppling",
    text: "Vi svarar snabbt och bokar in ett besök som passar din vardag.",
  },
  {
    icon: MessageSquare,
    title: "Tydlig kommunikation",
    text: "Inga dolda avgifter. Du får en klar prisbild innan vi börjar.",
  },
  {
    icon: ShieldCheck,
    title: "Rätt gjort från början",
    text: "Erfarna hantverkare som levererar snyggt och noggrant varje gång.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Enkelt, snabbt och pålitligt
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Vi fokuserar på det du behöver mest i vardagen: fungerande badrum
            och kök utan krångel. Du får snabb återkoppling, tydlig
            kommunikation och ett jobb som blir rätt gjort från början.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border bg-secondary/40 p-8 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
