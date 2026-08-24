import { Reveal, Stagger, staggerItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { motion } from "framer-motion";
import { skillGroups } from "../data/content";

const allSkills = Array.from(new Set(skillGroups.flatMap((g) => g.items)));

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I build with"
          subtitle="Languages, frameworks and platforms I reach for across full-stack, AI/ML and automation work."
          number="02"
        />
      </div>

      <Reveal className="relative mt-14 overflow-hidden py-4" delay={0.1}>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />
        <div className="flex w-max animate-marquee gap-4 [animation-play-state:running] hover:[animation-play-state:paused]">
          {[...allSkills, ...allSkills].map((skill, i) => (
            <span
              key={skill + i}
              className="whitespace-nowrap rounded-full glass px-6 py-3 font-mono text-sm text-ink-dim"
            >
              {skill}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="mx-auto mt-14 max-w-6xl px-6">
        <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <motion.div
              key={group.label}
              variants={staggerItem}
              className="group rounded-2xl glass p-6 transition-all hover:-translate-y-1.5 hover:border-violet-400/40"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                <span className="text-gradient">{group.label}</span>
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-ink-dim transition-colors group-hover:text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
