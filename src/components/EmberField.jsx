import { useEffect, useRef } from "react";

export default function EmberField({ density = 70 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let raf;
    let w, h;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resize = () => {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#e0193a", "#d4af37", "#00e5ff", "#9b5cf6"];

    const spawn = () => ({
      x: Math.random() * w,
      y: h + Math.random() * 100,
      r: (Math.random() * 1.8 + 0.4) * devicePixelRatio,
      speed: (Math.random() * 0.6 + 0.25) * devicePixelRatio,
      drift: (Math.random() - 0.5) * 0.4 * devicePixelRatio,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.6 + 0.3,
      flick: Math.random() * Math.PI * 2,
    });

    particles = Array.from({ length: density }, spawn);

    if (prefersReduced) {
      // Static, sparse, non-animated render
      particles.slice(0, 15).forEach((p) => {
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.arc(p.x, h * 0.6, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      return () => window.removeEventListener("resize", resize);
    }

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.y -= p.speed;
        p.x += p.drift;
        p.flick += 0.05;
        if (p.y < -10) {
          Object.assign(p, spawn(), { y: h + 10 });
        }
        const flicker = 0.6 + Math.sin(p.flick) * 0.4;
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * flicker;
        ctx.shadowBlur = 8 * devicePixelRatio;
        ctx.shadowColor = p.color;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
