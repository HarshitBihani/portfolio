import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { profile, socials } from "../data/content";
import { GithubIcon, LinkedinIcon, LeetcodeIcon, MailIcon } from "../lib/icons";
import { useMagnetic } from "../lib/useMagnetic";

const HeroScene = lazy(() => import("./three/HeroScene"));

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  leetcode: LeetcodeIcon,
  mail: MailIcon,
};

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function MagneticButton({
  onClick,
  className,
  children,
  label,
}: {
  onClick: () => void;
  className: string;
  children: React.ReactNode;
  label: string;
}) {
  const magnetic = useMagnetic(0.3);
  return (
    <motion.button
      ref={magnetic.ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      style={magnetic.style}
      data-cursor-hover
      data-cursor-label={label}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [show3d, setShow3d] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    scrollProgress.current = v;
  });

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const fine = window.matchMedia("(min-width: 640px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setShow3d(fine && !reduce && typeof window !== "undefined" && !!window.WebGLRenderingContext);
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      {show3d && (
        <div className="absolute inset-0 -z-[1]">
          <Suspense fallback={null}>
            <HeroScene scrollRef={scrollProgress} />
          </Suspense>
        </div>
      )}

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-sm uppercase tracking-[0.35em] text-cyan-300"
          >
            Hi, I&apos;m
          </motion.p>

          <h1 className="mt-3 font-display text-[15vw] font-bold leading-[0.9] text-ink sm:text-7xl lg:text-8xl">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Harshit
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="text-gradient block"
              >
                Bihani
              </motion.span>
            </span>
          </h1>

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
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollTo("projects")}
              label="Go"
              className="relative overflow-hidden rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-black"
            >
              View Projects
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo("contact")}
              label="Hi"
              className="rounded-full glass px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink"
            >
              Get In Touch
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.65 }}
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
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex justify-center md:justify-end"
        >
          <div className="relative h-52 w-52 animate-float sm:h-64 sm:w-64">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-violet-500/40 via-transparent to-cyan-400/40 blur-2xl" />
            <div className="relative h-full w-full rounded-full p-[3px] bg-gradient-to-br from-violet-500 via-fuchsia-400 to-cyan-300 shadow-[0_0_60px_-10px_rgba(139,92,246,0.6)]">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-full w-full rounded-full border-4 border-bg object-cover"
                loading="eager"
              />
            </div>
            <span className="absolute -bottom-2 -right-2 rounded-full glass px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
              Hyderabad, IN
            </span>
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
        data-cursor-hover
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
