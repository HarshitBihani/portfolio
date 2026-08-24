import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SESSION_KEY = "hb-portfolio-intro-seen";

export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const [skip] = useState(() => {
    if (typeof window === "undefined") return true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    return sessionStorage.getItem(SESSION_KEY) === "1";
  });

  useEffect(() => {
    if (skip) {
      onDone();
      return;
    }
    const start = performance.now();
    const duration = 1400;
    let raf: number;

    function tick(now: number) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem(SESSION_KEY, "1");
        setTimeout(() => setExiting(true), 300);
      }
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip]);

  if (skip || done) return null;

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={exiting ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (exiting) {
          setDone(true);
          onDone();
        }
      }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-bg"
    >
      <div className="relative flex flex-col items-center gap-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.4em] text-accent-soft"
        >
          Harshit Bihani
        </motion.p>
        <div className="font-display text-6xl font-bold text-gradient tabular-nums sm:text-7xl">
          {progress}
          <span className="text-3xl">%</span>
        </div>
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10 sm:w-56">
          <div
            className="h-full bg-gradient-to-r from-accent to-accent-soft"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
