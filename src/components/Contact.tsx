import { useState } from "react";
import { Copy, Check, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { profile, socials } from "../data/content";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "../lib/icons";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  leetcode: LeetcodeIcon,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — mailto link below still works
    }
  }

  return (
    <section id="contact" className="relative py-28 sm:py-40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent-soft">
            Get In Touch
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold text-ink sm:text-5xl">
            Let&apos;s build something{" "}
            <span className="text-gradient">worth shipping.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-ink-dim">
            Open to internships, collaborations and interesting problems — in software, AI/ML, or
            automation. I usually reply within a day or two.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            data-cursor-hover
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:scale-105"
          >
            {profile.email}
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            onClick={copyEmail}
            data-cursor-hover
            className="flex items-center gap-2 rounded-full glass px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-ink-dim transition-colors hover:text-accent-soft"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </Reveal>

        <Reveal delay={0.2} className="mt-4">
          <p className="text-sm text-ink-faint">{profile.location}</p>
        </Reveal>

        <Reveal delay={0.26} className="mt-10 flex items-center justify-center gap-4">
          {socials
            .filter((s) => s.icon !== "mail")
            .map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  data-cursor-hover
                  className="grid h-12 w-12 place-items-center rounded-full glass text-ink-dim transition-colors hover:text-accent-soft"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
        </Reveal>
      </div>
    </section>
  );
}
