export default function SolutionFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8">
      <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
        Frequently asked questions
      </h2>
      <div>
        {items.map((f) => (
          <details key={f.q} className="group border-b border-default py-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 font-medium text-foreground">
              {f.q}
              <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}