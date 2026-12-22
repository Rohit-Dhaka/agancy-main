"use client";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { navLinks, services } from "@/lib/site";
import { useSite } from "@/components/providers/SiteProvider";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import NewsletterForm from "@/components/forms/NewsletterForm";

export default function Footer() {
  const { info } = useSite();
  const social = Object.entries(info.social ?? {}).filter(([, url]) => url);

  return (
    <footer className="bg-foreground text-canvas/70">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="text-canvas" />
          {info.tagline && <p className="mt-3 text-sm">{info.tagline}</p>}
          {social.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-3 text-sm capitalize">
              {social.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="hover:text-canvas">
                  {name}
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-canvas">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-canvas">{l.label}</Link></li>
            ))}
          </ul>
          <h4 className="mb-3 mt-6 font-semibold text-canvas">Services</h4>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 4).map((s) => (
              <li key={s.title}><Link href="/services" className="hover:text-canvas">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-canvas">Contact</h4>
          <ul className="space-y-3 text-sm">
            {info.email && <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" />{info.email}</li>}
            {info.phone && <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" />{info.phone}</li>}
            {info.address && <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" />{info.address}</li>}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-canvas">Newsletter</h4>
          <p className="mb-3 text-sm">Updates aur offers seedha inbox me.</p>
          <NewsletterForm />
        </div>
      </Container>
      <div className="border-t border-canvas/10 py-5 text-center text-sm">
         All rights reserved./
      </div>
    </footer>
  );
}
