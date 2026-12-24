import { useRef, useEffect } from 'react';

const FLAKE_COUNT = 54;
const SPARKLE_COUNT = 16;

function createFlake(w, h, preload = false) {
  return {
    x: Math.random() * w,
    y: preload ? Math.random() * h : -12,
    r: 1.5 + Math.random() * 3.2,
    speedY: 0.45 + Math.random() * 1.05,
    driftX: (Math.random() - 0.5) * 0.4,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.35 + Math.random() * 0.55,
    tint: Math.random() > 0.22 ? '#FFF5F8' : '#F8D58B',
  };
}

function createSparkle(w, h) {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1 + Math.random() * 1.8,
    phase: Math.random() * Math.PI * 2,
    speed: 0.018 + Math.random() * 0.028,
  };
}

export default function SnowfallCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    let flakes = Array.from({ length: FLAKE_COUNT }, () =>
      createFlake(canvas.width, canvas.height, true)
    );
    let sparkles = Array.from({ length: SPARKLE_COUNT }, () =>
      createSparkle(canvas.width, canvas.height)
    );

    const renderFrame = (animate = true) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Soft twinkling gold stars
      sparkles.forEach((s) => {
        if (animate) s.phase += s.speed;
        const opacity = 0.15 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.fillStyle = '#F3CF7A';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Gentle falling snow & warm rose-gold flakes
      flakes.forEach((f) => {
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.tint;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (animate) {
          f.y += f.speedY;
          f.phase += 0.015;
          f.x += f.driftX + Math.sin(f.phase) * 0.35;

          if (f.y > canvas.height + 12) {
            Object.assign(f, createFlake(canvas.width, canvas.height, false));
          }
          if (f.x < -12) f.x = canvas.width + 12;
          if (f.x > canvas.width + 12) f.x = -12;
        }
      });

      if (animate) {
        rafId = requestAnimationFrame(() => renderFrame(true));
      }
    };

    renderFrame(!prefersReduced);

    const handleResize = () => {
      cancelAnimationFrame(rafId);
      resize();
      flakes = Array.from({ length: FLAKE_COUNT }, () =>
        createFlake(canvas.width, canvas.height, true)
      );
      sparkles = Array.from({ length: SPARKLE_COUNT }, () =>
        createSparkle(canvas.width, canvas.height)
      );
      renderFrame(!prefersReduced);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="xmas-snow-canvas"
    />
  );
}
