import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

const COLORS = ["139, 92, 246", "34, 211, 238", "245, 185, 66"];

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let rafId = 0;
    let running = true;

    function countFor(w: number, h: number) {
      const area = w * h;
      return Math.max(28, Math.min(90, Math.round(area / 22000)));
    }

    function resize() {
      const canvasEl = canvasRef.current;
      if (!canvasEl) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = width * dpr;
      canvasEl.height = height * dpr;
      canvasEl.style.width = width + "px";
      canvasEl.style.height = height + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = countFor(width, height);
      if (particles.length === 0) {
        particles = Array.from({ length: target }, () => spawn());
      } else if (particles.length < target) {
        particles.push(...Array.from({ length: target - particles.length }, () => spawn()));
      } else if (particles.length > target) {
        particles.length = target;
      }
    }

    function spawn(): Particle {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
      };
    }

    function step() {
      if (!running) return;
      ctx!.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        const dx = p.x - mouse.current.x;
        const dy = p.y - mouse.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140) {
          const force = (140 - dist) / 140;
          p.x += (dx / (dist || 1)) * force * 0.6;
          p.y += (dy / (dist || 1)) * force * 0.6;
        }

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
      }

      const linkDist = 130;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.16;
            ctx!.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      particles.forEach((p, i) => {
        const color = COLORS[i % COLORS.length];
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(${color}, 0.65)`;
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
      });

      rafId = requestAnimationFrame(step);
    }

    function onMouseMove(e: MouseEvent) {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    }
    function onLeave() {
      mouse.current.x = -9999;
      mouse.current.y = -9999;
    }
    function onVisibility() {
      running = document.visibilityState === "visible" && !reduceMotion;
      if (running) rafId = requestAnimationFrame(step);
      else cancelAnimationFrame(rafId);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    if (!reduceMotion) {
      running = true;
      rafId = requestAnimationFrame(step);
    } else {
      // static single paint for reduced-motion users
      step();
      running = false;
    }

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-(--color-bg)">
      {/* animated gradient orbs */}
      <div className="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-violet-600/20 blur-[110px] animate-float" />
      <div
        className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan-400/15 blur-[110px] animate-float"
        style={{ animationDelay: "-3s" }}
      />
      <div
        className="absolute bottom-0 left-1/4 h-[24rem] w-[24rem] rounded-full bg-amber-400/10 blur-[110px] animate-float"
        style={{ animationDelay: "-5.5s" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />
      <div className="relative h-full w-full noise" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(6,6,9,0.4)_80%,var(--color-bg)_100%)]" />
    </div>
  );
}
