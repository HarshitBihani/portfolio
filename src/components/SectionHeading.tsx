import { Reveal } from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : "text-left"}>
      <span
        className={`font-mono text-xs uppercase tracking-[0.3em] text-accent-soft ${
          align === "center" ? "block" : ""
        }`}
      >
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-ink-dim ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}
