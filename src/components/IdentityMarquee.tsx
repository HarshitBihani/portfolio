const WORDS = [
  "SOFTWARE DEVELOPER",
  "AI / ML",
  "DATA SCIENCE",
  "AUTOMATION",
  "CHESS PLAYER",
];

export default function IdentityMarquee() {
  const line = WORDS.join("  ✦  ") + "  ✦  ";

  return (
    <div className="relative overflow-hidden border-y border-white/5 py-6 sm:py-8">
      <div className="flex w-max animate-marquee gap-0 [animation-duration:26s]">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="whitespace-nowrap px-4 font-display text-4xl font-bold uppercase leading-none text-transparent sm:text-6xl"
            style={{ WebkitTextStroke: "1px rgba(237,233,254,0.35)" }}
          >
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}
