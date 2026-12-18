interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center mx-auto" : "text-left"} max-w-2xl reveal`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2
        className={`font-serif text-3xl md:text-5xl leading-[1.15] ${
          tone === "dark" ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <div className={`h-px w-16 bg-gold mt-6 ${centered ? "mx-auto" : ""}`} />
      {description && (
        <p
          className={`mt-6 text-base leading-relaxed ${
            tone === "dark" ? "text-cream/70" : "text-stone"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
