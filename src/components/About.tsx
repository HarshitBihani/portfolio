import { Reveal } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/content";

const FACTS = [
  { label: "Based in", value: "Hyderabad, India" },
  { label: "Focus", value: "Full-Stack · AI/ML · Automation" },
  { label: "Studying", value: "VIT Bhopal & IIT Madras" },
  { label: "Also known for", value: "Competitive Chess" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="About Me" title="A bit about who I am" number="01" />

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-[1fr_0.8fr]">
          <div className="space-y-5">
            {profile.bio.map((para, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-base leading-relaxed text-ink-dim sm:text-lg">{para}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1">
              {FACTS.map((f) => (
                <div
                  key={f.label}
                  className="rounded-2xl glass p-5 transition-transform hover:-translate-y-1"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-300">
                    {f.label}
                  </p>
                  <p className="mt-2 font-display text-lg text-ink">{f.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
