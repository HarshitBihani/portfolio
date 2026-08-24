import { Reveal } from "./Reveal";
import KineticText from "./KineticText";
import SectionWatermark from "./SectionWatermark";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  number,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  number?: string;
}) {
  return (
    <div className="relative">
      {number && <SectionWatermark number={number} />}
      <Reveal className={`relative ${align === "center" ? "text-center" : "text-left"}`}>
        <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-violet-400" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</span>
          {align === "center" && <span className="h-px w-8 bg-gradient-to-l from-transparent to-violet-400" />}
        </div>
        <KineticText
          as="h2"
          text={title}
          className={`mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl md:text-5xl ${
            align === "center" ? "flex flex-wrap justify-center" : ""
          }`}
        />
        {subtitle && (
          <p className={`mt-4 text-ink-dim ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{subtitle}</p>
        )}
      </Reveal>
    </div>
  );
}
