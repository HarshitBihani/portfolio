import { Reveal } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="Experience" title="Where I've worked" number="03" />

        <div className="relative mt-16">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-400/60 via-cyan-300/40 to-transparent sm:left-[9px]" />
          <div className="space-y-10">
            {experience.map((job, i) => (
              <Reveal key={job.role} delay={i * 0.1}>
                <div className="relative pl-10 sm:pl-12">
                  <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-cyan-300 bg-bg shadow-[0_0_16px_2px_rgba(34,211,238,0.5)] sm:h-[19px] sm:w-[19px]" />
                  <div className="rounded-2xl glass p-6 transition-transform hover:-translate-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-ink">{job.role}</h3>
                      <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                        {job.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink-dim">
                      {job.org} · {job.mode}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-ink-dim">
                          <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-violet-400" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
