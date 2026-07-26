export function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  onDark = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  onDark?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2
        className={`text-3xl md:text-4xl font-semibold ${
          onDark ? "text-canvas" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 leading-relaxed ${onDark ? "text-canvas/75" : "text-ink/70"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
