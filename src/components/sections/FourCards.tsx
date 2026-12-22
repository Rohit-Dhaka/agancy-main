import { Zap, ShieldCheck, Users, Rocket } from "lucide-react";
import Container from "@/components/ui/Container";

const cards = [
  { icon: Zap, title: "Fast Delivery", text: "Clear timeline aur weekly updates." },
  { icon: ShieldCheck, title: "Secure Code", text: "Best security practices follow karte hain." },
  { icon: Users, title: "Expert Team", text: "Experienced developers aur designers." },
  { icon: Rocket, title: "Scalable", text: "Jo business ke saath grow kare." },
];

export default function FourCards() {
  return (
    <section className="-mt-16 pb-16">
      <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-100">
            <Icon className="h-8 w-8 text-indigo-600" />
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}