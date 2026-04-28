import { Users, MapPin, Clock, ThumbsUp } from "lucide-react";

const stats = [
  { icon: Users, value: "200+", label: "Nöjda kunder" },
  { icon: MapPin, value: "Göteborg", label: "& omnejd" },
  { icon: Clock, value: "Samma dag", label: "i akuta ärenden" },
  { icon: ThumbsUp, value: "5★", label: "Snittbetyg" },
];

export default function TrustStats() {
  return (
    <section className="border-y bg-white py-10">
      <div className="mx-auto max-w-6xl px-6">
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <dt className="text-2xl font-bold text-foreground">{value}</dt>
              <dd className="text-sm text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
