import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/** Giant faint numeral sitting behind a section's heading, drifting slowly
 *  on scroll — a common "studio portfolio" layout signature. */
export default function SectionWatermark({ number }: { number: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.span
        style={{ y }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[26vw] font-bold leading-none text-white/[0.03] sm:text-[20vw]"
      >
        {number}
      </motion.span>
    </div>
  );
}
