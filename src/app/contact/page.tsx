import type { Metadata } from "next";

import ContactHero from "@/components/contact/ContactHero";
import ContactMethods from "@/components/contact/ContactMethods";
import ContactForm from "@/components/contact/ContactForm";

import { site } from "@/lib/site";
import ContactFaq from "@/components/contact/ContactFaq";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your project. Contact us by email, phone, WhatsApp, or our enquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero email={site.email} />
      <ContactMethods />
      <ContactForm
        email={site.email}
        phone={site.phone}
        address={site.address}
      />  
      <ContactFaq/>    
    </>
  );
}