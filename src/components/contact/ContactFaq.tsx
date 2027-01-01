import FaqSection from "@/components/ui/FaqSection";

// Draft answers. Please check them and edit anything that is not true for your agency.
const contactFaqs = [
  {
    q: "How can I contact AtmoCode?",
    a: "You can fill in the contact form, message us on WhatsApp, email info@atmocode.com, call +91 74040 37840 or book a free call.",
  },
  {
    q: "How soon will I get a reply?",
    a: "We reply within 24 hours on WhatsApp and through the contact form.",
  },
  {
    q: "Is the first call free?",
    a: "Yes. You can book a free 30-minute call on Google Meet. There is no commitment.",
  },
  {
    q: "What should I include in my message?",
    a: "Tell us about your business, what you want to build, the main features you need and when you would like to launch. A few lines are enough to start.",
  },
  {
    q: "Can I attach a project brief?",
    a: "Yes. You can upload a PDF, Word document, PNG, JPG or ZIP file of up to 10 MB with the contact form.",
  },
  {
    q: "What happens after I send my enquiry?",
    a: "We read your message, contact you to discuss your idea, and then suggest a plan and share a quote.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We are based in India and work with clients worldwide.",
  },
];

export default function ContactFaq() {
  return (
   <FaqSection
  items={contactFaqs}
  title="Contact FAQs"
  description="Quick answers before you reach out."
/>
  );
}