import { Award, BookOpen, ExternalLink, Trophy } from "lucide-react";
import { Reveal } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { achievements, certifications, publications } from "../data/content";

function Column({
  icon,
  title,
  children,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="rounded-2xl glass p-6 h-full">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-cyan-300">
            {icon}
          </div>
          <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        </div>
        <div className="mt-5 space-y-4">{children}</div>
      </div>
    </Reveal>
  );
}

function CertLink({ href, label = "View Certificate" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-cursor-hover
      className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-cyan-300 hover:underline"
    >
      {label} <ExternalLink size={11} />
    </a>
  );
}

export default function CertsAchievements() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Recognition" title="Certifications, publications & achievements" number="06" />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Column icon={<Award size={18} />} title="Certifications" delay={0}>
            {certifications.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-medium leading-snug text-ink">{c.title}</p>
                <p className="mt-1 text-xs text-ink-dim">
                  {c.org} · {c.period}
                </p>
                {c.certUrl && <CertLink href={c.certUrl} />}
              </div>
            ))}
          </Column>

          <Column icon={<BookOpen size={18} />} title="Publications" delay={0.1}>
            {publications.map((p) => (
              <div key={p.title}>
                <p className="text-sm font-medium leading-snug text-ink">{p.title}</p>
                <p className="mt-1 text-xs text-ink-dim">
                  {p.venue} · {p.period}
                </p>
                {p.certUrl && <CertLink href={p.certUrl} label="View Paper" />}
              </div>
            ))}
          </Column>

          <Column icon={<Trophy size={18} />} title="Leadership & Achievements" delay={0.2}>
            <ul className="space-y-3">
              {achievements.map((a) => (
                <li key={a.text} className="flex gap-2.5 text-sm leading-relaxed text-ink-dim">
                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-amber-400" />
                  <span>
                    {a.text}
                    {a.certUrl && (
                      <>
                        {" "}
                        <a
                          href={a.certUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor-hover
                          className="inline-flex items-center gap-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300 hover:underline"
                        >
                          (certificate <ExternalLink size={9} />)
                        </a>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Column>
        </div>
      </div>
    </section>
  );
}
