import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

/** On desktop: pins the section and translates the card track horizontally
 *  as the user scrolls vertically (classic "awwwards" gallery scroll).
 *  On mobile / touch or reduced-motion: falls back to a normal horizontal
 *  swipeable row with scroll-snap — pinning fights touch scrolling badly. */
export default function HorizontalGallery({ children }: { children: ReactNode[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinEnabled, setPinEnabled] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 900px) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPinEnabled(mql.matches && !reduce);
    function onChange(e: MediaQueryListEvent) {
      setPinEnabled(e.matches && !reduce);
    }
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!pinEnabled) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.8,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    }, section);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [pinEnabled]);

  if (!pinEnabled) {
    return (
      <div className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 [scrollbar-width:thin]">
        {children.map((child, i) => (
          <div key={i} className="w-[85vw] max-w-md flex-shrink-0 snap-start sm:w-[420px]">
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={sectionRef} className="relative">
      <div className="flex h-screen items-center overflow-hidden">
        <div ref={trackRef} className="flex gap-8 will-change-transform">
          <div className="w-[6vw] flex-shrink-0 sm:w-[10vw]" aria-hidden />
          {children.map((child, i) => (
            <div key={i} className="w-[80vw] max-w-lg flex-shrink-0 sm:w-[46vw] lg:w-[34vw]">
              {child}
            </div>
          ))}
          <div className="w-[6vw] flex-shrink-0 sm:w-[10vw]" aria-hidden />
        </div>
      </div>
    </div>
  );
}
