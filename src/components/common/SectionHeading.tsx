type Props = { title: string; text?: string };

export default function SectionHeading({ title, text }: Props) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-[Quicksand] text-3xl font-bold text-black md:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-black/70">{text}</p>}
    </div>
  );
}