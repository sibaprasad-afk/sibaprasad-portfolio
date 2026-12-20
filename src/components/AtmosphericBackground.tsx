import { useEffect, useRef } from 'react';

interface AtmosphericBackgroundProps {
  theme: 'dark' | 'light';
  paused?: boolean;
}

interface DustSpec {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  soft: boolean;
}

export function AtmosphericBackground({
  theme,
  paused = false,
}: AtmosphericBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  const pausedRef = useRef(paused);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastPopulatedWidth = width;
    let lastPopulatedHeight = height;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let lastTime = performance.now();

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      tx: width * 0.5,
      ty: height * 0.5,
    };

    let specs: DustSpec[] = [];

    const populate = () => {
      const count = width < 768 ? 48 : 104;
      specs = Array.from({ length: count }, (_, i) => {
        const soft = i % 6 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 8,
          vy: -3 - Math.random() * 11,
          size: soft ? 2.4 + Math.random() * 3.8 : 0.7 + Math.random() * 1.4,
          alpha: soft ? 0.14 + Math.random() * 0.18 : 0.35 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 1.1,
          soft,
        };
      });
      lastPopulatedWidth = width;
      lastPopulatedHeight = height;
    };

    const resize = (forcePopulate = false) => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const widthChanged = Math.abs(nextWidth - lastPopulatedWidth) > 2;
      const heightJump = Math.abs(nextHeight - lastPopulatedHeight) > 120;

      // Ignore minor mobile browser address-bar height changes to prevent jitter
      if (!forcePopulate && !widthChanged && !heightJump) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (forcePopulate || widthChanged || heightJump) {
        populate();
      }
    };

    resize(true);

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };

    const onResize = () => resize(false);

    const renderFrame = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const isDark = themeRef.current === 'dark';

      // Clean gallery void (dark) or architectural concrete gray (light)
      ctx.fillStyle = isDark ? '#050507' : '#C4C4C2';
      ctx.fillRect(0, 0, width, height);

      // Extremely restrained radial atmosphere lift
      const ambient = ctx.createRadialGradient(
        width * 0.5 + (pointer.x - width * 0.5) * 0.12,
        height * 0.5 + (pointer.y - height * 0.5) * 0.12,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.55
      );
      if (isDark) {
        ambient.addColorStop(0, 'rgba(32, 38, 52, 0.24)');
        ambient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        ambient.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
        ambient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, width, height);

      // Floating monochrome dust/star specks
      for (let i = 0; i < specs.length; i += 1) {
        const s = specs[i];
        if (!prefersReducedMotion) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;

          const dx = s.x - pointer.x;
          const dy = s.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 1) {
            const push = (1 - dist / 160) * 0.35;
            s.x += (dx / dist) * push;
            s.y += (dy / dist) * push;
          }

          if (s.y < -12) {
            s.y = height + 12;
            s.x = Math.random() * width;
          }
          if (s.x < -12) s.x = width + 12;
          if (s.x > width + 12) s.x = -12;
        }

        const twinkle = 0.72 + Math.sin(time * 0.0016 * s.speed + s.phase) * 0.28;
        const a = s.alpha * twinkle;

        if (s.soft) {
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 2.2);
          if (isDark) {
            g.addColorStop(0, `rgba(244, 244, 245, ${a})`);
            g.addColorStop(1, 'rgba(244, 244, 245, 0)');
          } else {
            g.addColorStop(0, `rgba(14, 15, 18, ${a * 0.42})`);
            g.addColorStop(1, 'rgba(14, 15, 18, 0)');
          }
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = isDark
            ? `rgba(244, 244, 245, ${a})`
            : `rgba(12, 13, 16, ${a * 0.45})`;
          ctx.fillRect(s.x, s.y, s.size, s.size);
        }
      }
    };

    const draw = (time: number) => {
      if (document.hidden || pausedRef.current) {
        lastTime = time;
        rafId = requestAnimationFrame(draw);
        return;
      }

      renderFrame(time);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    if (prefersReducedMotion) {
      renderFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
