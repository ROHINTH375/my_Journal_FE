export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      {eyebrow ? (
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">{eyebrow}</p>
      ) : null}
      <h2 className={`font-serif text-3xl font-semibold text-ink ${eyebrow ? "mt-2" : ""}`}>{title}</h2>
      {description ? <p className="mt-3 max-w-2xl text-ink-soft">{description}</p> : null}
    </div>
  );
}
