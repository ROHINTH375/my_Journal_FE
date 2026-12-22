export default function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <div>
      {eyebrow ? (
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">{eyebrow}</p>
      ) : null}
      <Heading className={`font-serif text-3xl font-semibold text-ink ${eyebrow ? "mt-2" : ""}`}>
        {title}
      </Heading>
      {description ? <p className="mt-3 max-w-2xl text-ink-soft">{description}</p> : null}
    </div>
  );
}
