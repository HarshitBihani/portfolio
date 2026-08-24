import { GraduationCap } from "lucide-react";
import { Stagger, staggerItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { motion } from "framer-motion";
import { education } from "../data/content";

export default function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading eyebrow="Education" title="Academic background" number="05" />

        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {education.map((edu) => (
            <motion.div
              key={edu.school}
              variants={staggerItem}
              className="flex flex-col rounded-2xl glass p-6 transition-transform hover:-translate-y-1.5"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-cyan-300">
                <GraduationCap size={20} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{edu.school}</h3>
              <p className="mt-1 text-sm text-ink-dim">{edu.degree}</p>
              <div className="mt-4 flex flex-1 items-end justify-between gap-2 pt-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  {edu.period}
                </span>
                {edu.detail && (
                  <span className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-ink-dim">
                    {edu.detail}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
