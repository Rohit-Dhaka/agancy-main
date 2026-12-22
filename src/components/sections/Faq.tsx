import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionHeading eyebrow="FAQ" title="Aksar puche jaane wale sawal" />
        <Accordion items={faqs} />
      </Container>
    </section>
  );
}