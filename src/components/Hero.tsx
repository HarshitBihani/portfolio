import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile, socials } from "../data/content";
import { GithubIcon, LinkedinIcon, LeetcodeIcon, MailIcon } from "../lib/icons";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  leetcode: LeetcodeIcon,
  mail: MailIcon,
};

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-sm uppercase tracking-[0.35em] text-cyan-300"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-3 font-display text-5xl font-bold leading-[1.05] text-ink sm:text-6xl lg:text-7xl"
          >
            Harshit <span className="text-gradient">Bihani</span>
          </motion.h1>

          <div className="mt-5 h-9 overflow-hidden font-display text-xl text-ink-dim sm:text-2xl">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={{ y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -28, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                {profile.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => scrollTo("projects")}
              data-cursor-hover
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:scale-105"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo("contact")}
              data-cursor-hover
              className="rounded-full glass px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-cyan-300"
            >
              Get In Touch
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 flex items-center gap-4"
          >
            {socials.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={s.label}
                  data-cursor-hover
                  className="grid h-11 w-11 place-items-center rounded-full glass text-ink-dim transition-colors hover:text-cyan-300"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80"
        >
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-violet-400/30" />
          <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-violet-500/30 via-transparent to-cyan-400/30 blur-2xl" />
          <div className="relative h-full w-full animate-float rounded-full p-[3px] bg-gradient-to-br from-violet-500 via-fuchsia-400 to-cyan-300">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-full w-full rounded-full border-4 border-bg object-cover"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-ink-faint"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-[1.5px] bg-gradient-to-b from-cyan-300 to-transparent"
        />
      </motion.button>
    </section>
  );
}
