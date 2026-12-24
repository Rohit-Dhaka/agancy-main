import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

type ContactHeroProps = {
  email?: string;
  whatsappNumber?: string;
};

const WHATSAPP_MESSAGE = "Hi AtmoCode, I want to discuss a project.";

// The defaults are temporary until Site Info comes from the backend.
const ContactHero = ({
  email = "info@atmocode.com",
  whatsappNumber = "917404037840",
}: ContactHeroProps) => {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <section className="bg-foreground text-canvas">
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-0">
        <div className="flex flex-col items-start lg:pr-10">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl">
            HELLO, LET&apos;S
            <span className="sm:block"> BUILD SOMETHING GREAT.</span>
          </h1>

          <div className="max-w-xl space-y-3 pt-8">
            <p className="font-heading text-xl font-semibold">
              Have a question? An idea? A goal you&apos;re working toward?
            </p>
            <p className="text-base leading-7 text-canvas/70">
              Tell AtmoCode what you&apos;re looking for. Whether it&apos;s a
              new project, a redesign, a partnership, or support, we&apos;re
              here to help you find the next step.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={`mailto:${email}`} variant="primary">
              Send an Email
              <ArrowDownRight size={16} aria-hidden="true" />
            </Button>

            <Button href="/services" variant="light">
              View Services
              <ArrowDownRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden border-t border-canvas/10 pt-12 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 top-20 h-[300px] w-[300px]"
          >
            <div className="absolute inset-0 rounded-full border border-canvas/10" />
            <div className="absolute inset-[35px] rounded-full border border-canvas/10" />
            <div className="absolute inset-[70px] rounded-full border border-canvas/10" />
            <div className="absolute inset-5 rotate-45 rounded-full border border-dashed border-canvas/10" />
            <span className="absolute right-7 top-[75px] h-2 w-2 rounded-full bg-canvas/50" />
            <span className="absolute bottom-[65px] left-[45px] h-1.5 w-1.5 rounded-full bg-canvas/30" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between text-sm text-canvas/70">
              <span>DIRECT LINE</span>
              <span>WhatsApp</span>
            </div>

            <h2 className="mt-14 text-2xl font-bold sm:text-3xl">
              Let&apos;s talk
              <span className="block">about your idea.</span>
            </h2>
            <p className="mt-6 text-base leading-7 text-canvas/70">
              Have a project in mind? Send us a message directly on WhatsApp.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-12 flex items-center justify-between gap-4 border-y border-canvas/10 py-6"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-whatsapp text-primary-foreground transition-transform duration-300 group-hover:scale-105">
                  <BsWhatsapp size={28} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">
                    Chat on WhatsApp
                  </span>
                  <span className="mt-1 block text-xs text-canvas/70">
                    Usually replies within 24 hours
                  </span>
                </span>
              </span>
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactHero;