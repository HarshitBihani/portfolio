import { ExternalLink, Crown, ScanFace, Sprout, Workflow, type LucideIcon } from "lucide-react";
import { Reveal, Stagger, staggerItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import HorizontalGallery from "./HorizontalGallery";
import { motion } from "framer-motion";
import { projects } from "../data/content";
import { GithubIcon } from "../lib/icons";

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

const COVER_ICONS: Record<string, LucideIcon> = { Crown, ScanFace, Sprout, Workflow };

function CardCover({ project }: { project: (typeof featured)[number] }) {
  const Icon = project.coverIcon ? COVER_ICONS[project.coverIcon] : null;

  return (
    <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/10] overflow-hidden bg-bg-soft">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,color-mix(in_srgb,var(--color-accent)_18%,transparent),transparent_70%)]" />
      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={`${project.title} logo`}
            className="h-24 w-24 object-contain drop-shadow-[0_0_30px_rgba(62,166,255,0.35)] sm:h-28 sm:w-28"
            loading="lazy"
          />
        ) : Icon ? (
          <Icon className="h-16 w-16 text-accent-soft/70" strokeWidth={1.2} />
        ) : null}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
    </div>
  );
}

function FeaturedCard({ project }: { project: (typeof featured)[number] }) {
  return (
    <TiltCard className="flex h-full min-h-[540px] flex-col p-7 sm:min-h-[580px]">
      <CardCover project={project} />

      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">{project.title}</h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-accent-soft">{project.period}</p>
        </div>
        <div className="flex flex-shrink-0 gap-2">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              data-cursor-label="Open"
              aria-label={`${project.title} — ${link.label}`}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-ink-dim transition-colors hover:border-accent-soft/50 hover:text-accent-soft"
            >
              {link.label.toLowerCase().includes("github") ? (
                <GithubIcon className="h-[15px] w-[15px]" />
              ) : (
                <ExternalLink size={15} />
              )}
            </a>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-dim sm:text-base">{project.description}</p>

      {project.points.length > 0 && (
        <ul className="mt-4 space-y-2">
          {project.points.map((point) => (
            <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-ink-dim">
              <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent-soft" />
              {point}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-1 flex-wrap items-end gap-2 pt-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-ink-dim"
          >
            {t}
          </span>
        ))}
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A mix of shipped products, internship work, and projects exploring AI, automation and data. Scroll to explore →"
        />
      </div>

      <div className="mt-16">
        <HorizontalGallery>
          {featured.map((project) => (
            <FeaturedCard key={project.title} project={project} />
          ))}
        </HorizontalGallery>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <Reveal delay={0.1} className="mt-6">
          <h3 className="font-display text-lg font-semibold text-ink-dim">More projects</h3>
        </Reveal>

        <Stagger className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((project) => (
            <motion.div
              key={project.title}
              variants={staggerItem}
              className="flex flex-col rounded-2xl glass p-6 transition-transform hover:-translate-y-1.5"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-display text-base font-semibold text-ink">{project.title}</h4>
                <a
                  href={project.links[0]?.href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-hover
                  aria-label={project.title}
                  className="mt-1 flex-shrink-0 text-ink-dim transition-colors hover:text-accent-soft"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-dim">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] text-ink-faint"
                  >
                    {t}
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
