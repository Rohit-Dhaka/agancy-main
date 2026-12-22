import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/forms/ContactForm";
import Faq from "@/components/sections/Faq";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const info = [
    { icon: Mail, label: "Email", value: site.email },
    { icon: Phone, label: "Phone", value: site.phone },
    { icon: MapPin, label: "Address", value: site.address },
  ];
  return (
    <>
      <PageHeader title="Contact Us" subtitle="Apna project batayein, hum 24 ghante me reply karenge." />
      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-3"><ContactForm /></div>
        </Container>
      </section>
      <Faq />
    </>
  );
}