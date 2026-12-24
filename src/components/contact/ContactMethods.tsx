import { ArrowRight, CalendarDays, PencilLine } from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ||
  "mailto:info@atmocode.com?subject=Book%20a%20free%20call";

const WHATSAPP_URL = `https://wa.me/917404037840?text=${encodeURIComponent(
  "Hi AtmoCode, I want to discuss a project."
)}`;

const METHODS = [
  {
    title: "Book a free call",
    description:
      "Choose a time that works for you for a 30-minute chat on Google Meet.",
    action: "Pick a time",
    href: BOOKING_URL,
    icon: CalendarDays,
    featured: true,
  },
  {
    title: "WhatsApp",
    description:
      "The fastest way to chat. Message us and we'll reply within 24 hours.",
    action: "Chat on WhatsApp",
    href: WHATSAPP_URL,
    icon: BsWhatsapp,
    featured: false,
  },
  {
    title: "Send a message",
    description:
      "Share your project in a few lines. We'll get back to you within 24 hours.",
    action: "Write to us",
    href: "#contact-form",
    icon: PencilLine,
    featured: false,
  },
];

const ContactMethods = () => {
  return (
    <section className="bg-surface">
      <Container className="py-16 sm:py-24">
        <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Have an idea?
          <span className="block">Let&apos;s build it.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          Book a free call, message us on WhatsApp, or send us your project
          details. No commitment needed.
        </p>

        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6">
          {METHODS.map(
            ({ title, description, action, href, icon: Icon, featured }) => (
              <li
                key={title}
                className={`flex flex-col items-start rounded-3xl border p-6 lg:p-8 ${
                  featured
                    ? "border-foreground bg-foreground text-canvas"
                    : "border-default bg-canvas text-foreground"
                }`}
              >
                <div className="flex w-full flex-wrap items-start justify-between gap-3">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-full ${
                      featured
                        ? "bg-primary text-primary-foreground"
                        : "bg-surface text-primary"
                    }`}
                  >
                    <Icon size={24} aria-hidden="true" />
                  </span>

                  {featured && (
                    <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground">
                      Recommended
                    </span>
                  )}
                </div>

                <h3 className="mt-6 text-2xl font-bold">{title}</h3>
                <p
                  className={`mb-6 mt-3 leading-7 ${
                    featured ? "text-canvas/70" : "text-muted"
                  }`}
                >
                  {description}
                </p>

                <Button
                  href={href}
                  variant={featured ? "primary" : "outline"}
                  className="mt-auto"
                >
                  {action}
                  <ArrowRight size={18} aria-hidden="true" />
                </Button>
              </li>
            )
          )}
        </ul>
      </Container>
    </section>
  );
};

export default ContactMethods;  