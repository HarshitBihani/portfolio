import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-ink-faint sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind & Framer Motion.</p>
        <p className="font-mono">Designed &amp; deployed with a bit of Claude Code assistance ✨</p>
      </div>
    </footer>
  );
}
