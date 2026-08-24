import { motion } from "framer-motion";

/** Splits text into words, each masked in an overflow-hidden box, and reveals
 *  them with a staggered clip-up animation when scrolled into view. */
export default function KineticText({
  text,
  className,
  as: Tag = "span",
  delay = 0,
  once = true,
}: {
  text: string;
  className?: string;
  as?: "span" | "div" | "h2" | "h3";
  delay?: number;
  once?: boolean;
}) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "110%", rotate: 4 }}
            whileInView={{ y: "0%", rotate: 0 }}
            viewport={{ once, amount: 0.6 }}
            transition={{
              duration: 0.7,
              delay: delay + i * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
