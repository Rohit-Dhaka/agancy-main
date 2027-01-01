import FaqSection from "@/components/ui/FaqSection";

// Draft answers. Please check them and edit anything that is not true for your agency.
const faqs = [
  {
    q: "What services does AtmoCode provide?",
    a: "We specialize in UI/UX design, website development, web applications, e-commerce solutions, SaaS products, branding, and ongoing maintenance.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "It depends on the size of the project. A simple website usually takes a few weeks, while larger web apps and custom software take longer. We share a clear timeline before we start.",
  },
  {
    q: "How much does a website cost?",
    a: "The cost depends on the number of pages, the features you need and the amount of design work. Tell us about your idea and we will send you a clear quote within 24 hours.",
  },
  {
    q: "Do you create custom website designs?",
    a: "Yes. Every design is made from scratch around your brand and your customers. We do not use ready-made templates.",
  },
  {
    q: "Will my website be mobile-friendly?",
    a: "Yes. Every website we build is fully responsive and tested on phones, tablets and desktops.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer maintenance and support plans that cover updates, backups, security checks and small changes.",
  },
  {
    q: "How do I get started?",
    a: "Send us a message through the contact page. We will talk about your idea, suggest the best plan and share a quote. Once you approve it, we start working.",
  },
];

export default function Faq() {
  return <FaqSection items={faqs} />;
}