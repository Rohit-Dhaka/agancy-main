import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function StartProject() {
  return (
    <section className="py-20">
      <Container>
        <div className="rounded-3xl bg-indigo-600 px-6 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Apna project start karne ke liye ready hain?</h2>
          <p className="mx-auto mt-4 max-w-xl text-indigo-100">Free consultation lein aur 24 ghante me apna quote paayein.</p>
          <div className="mt-8"><Button href="/contact" variant="light">Start Your Project</Button></div>
        </div>
      </Container>
    </section>
  );
}