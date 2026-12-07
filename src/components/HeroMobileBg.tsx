import { useEffect, useRef } from 'react';

interface EmberMote {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  phase: number;
  alpha: number;
  color: string;
}

const EMBER_COLORS = [
  '251, 191, 36', // amber-400
  '249, 115, 22', // orange-500
  '254, 243, 199', // amber-100
];

export function HeroMobileBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    if (mqDesktop.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const motes: EmberMote[] = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      radius: 1.1 + (i % 4) * 0.65,
      speedY: 0.00018 + Math.random() * 0.00028,
      speedX: (Math.random() - 0.5) * 0.00012,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55,
      color: EMBER_COLORS[i % EMBER_COLORS.length],
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || 520;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - start) * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Moving warm aurora pools (kept localized so obsidian contrast stays crisp)
      const orb1X = width * (0.76 + Math.sin(t * 0.55) * 0.14);
      const orb1Y = height * (0.28 + Math.cos(t * 0.42) * 0.12);
      const r1 = Math.max(width, height) * 0.46;
      const g1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, r1);
      g1.addColorStop(0, 'rgba(249, 115, 22, 0.28)');
      g1.addColorStop(0.45, 'rgba(234, 88, 12, 0.11)');
      g1.addColorStop(1, 'rgba(5, 5, 6, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * (0.24 + Math.cos(t * 0.48) * 0.16);
      const orb2Y = height * (0.64 + Math.sin(t * 0.52) * 0.11);
      const r2 = Math.max(width, height) * 0.38;
      const g2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, r2);
      g2.addColorStop(0, 'rgba(245, 158, 11, 0.2)');
      g2.addColorStop(0.5, 'rgba(180, 83, 9, 0.07)');
      g2.addColorStop(1, 'rgba(5, 5, 6, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Floating ember motes echoing the desktop 3D sculpture
      for (const m of motes) {
        if (!prefersReducedMotion) {
          m.y -= m.speedY * (height / 520) * 1.4;
          m.x += m.speedX + Math.sin(t * 1.1 + m.phase) * 0.00025;
          if (m.y < -0.05) {
            m.y = 1.05;
            m.x = Math.random();
          }
          if (m.x < -0.05) m.x = 1.05;
          if (m.x > 1.05) m.x = -0.05;
        }

        const px = m.x * width;
        const py = m.y * height;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 2.2 + m.phase);
        const a = m.alpha * twinkle;

        const glowR = m.radius * 4.5;
        const mg = ctx.createRadialGradient(px, py, 0, px, py, glowR);
        mg.addColorStop(0, `rgba(${m.color}, ${a})`);
        mg.addColorStop(0.35, `rgba(${m.color}, ${a * 0.38})`);
        mg.addColorStop(1, `rgba(${m.color}, 0)`);

        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(px, py, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden lg:hidden"
      style={{
        maskImage:
          'linear-gradient(to bottom, transparent 0%, black 18%, black 68%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 18%, black 68%, transparent 100%)',
      }}
    >
      <div className="mobile-aurora-ribbon absolute -inset-x-12 top-6 h-[72%]" />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
