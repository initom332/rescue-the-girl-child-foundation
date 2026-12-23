export default function Timeline({
  items,
}: {
  items: { year: string; title: string; text: string }[];
}) {
  return (
    <ol className="relative border-l-2 border-line/20 pl-8 space-y-10">
      {items.map((item) => (
        <li key={item.year} className="relative">
          <span className="absolute -left-[41px] top-0 h-5 w-5 rounded-full bg-accent ring-4 ring-canvas" />
          <p className="eyebrow mb-1">{item.year}</p>
          <h3 className="font-display text-xl font-semibold text-ink mb-2">
            {item.title}
          </h3>
          <p className="text-ink/70 leading-relaxed max-w-2xl">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
