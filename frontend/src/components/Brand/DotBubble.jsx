import { useEffect, useRef } from 'react';

/**
 * The forum's mark drawn in moving dots: a speech bubble with a spark left open
 * in the middle, and one red dot at its heart (the question). Rings travel out
 * from the red dot through the rest (the answers).
 *
 * Decorative only. It stands still for people who ask for less motion, and it
 * stops drawing while it is off screen or the tab is hidden.
 */
const BUBBLE =
  'M18 9h28a9 9 0 0 1 9 9v20a9 9 0 0 1-9 9H31L18.5 57.5V47H18a9 9 0 0 1-9-9V18a9 9 0 0 1 9-9z';
const SPARK =
  'M32 12.5Q34.5 25.5 47.5 28Q34.5 30.5 32 43.5Q29.5 30.5 16.5 28Q29.5 25.5 32 12.5z';
const CENTER = { x: 32, y: 28 };
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const GATHER_SECONDS = 1.8;

/** Dots on a sunflower spiral, kept where they fall in the bubble but not the spark. */
function buildDots(ctx) {
  const bubble = new Path2D(BUBBLE);
  const spark = new Path2D(SPARK);
  const dots = [];
  for (let i = 1; i < 2600; i += 1) {
    const r = 0.72 * Math.sqrt(i);
    const a = i * GOLDEN_ANGLE;
    const x = CENTER.x + Math.cos(a) * r;
    const y = CENTER.y + Math.sin(a) * r;
    if (!ctx.isPointInPath(bubble, x, y) || ctx.isPointInPath(spark, x, y)) continue;
    dots.push({
      x,
      y,
      r,
      // Where the dot flies in from, and how late it sets off.
      fromX: CENTER.x + Math.cos(a) * (r + 18 + ((i * 7) % 23)),
      fromY: CENTER.y + Math.sin(a) * (r + 18 + ((i * 13) % 23)),
      delay: ((i * 37) % 100) / 220,
    });
  }
  return dots;
}

export default function DotBubble({ className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return undefined;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const dots = buildDots(ctx);
    const styles = getComputedStyle(document.documentElement);
    const ink = styles.getPropertyValue('--primary').trim();
    const accent = styles.getPropertyValue('--accent').trim();
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

    let frame = 0;
    let visible = true;
    let elapsed = 0;
    let last = 0;

    const draw = (t) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      const scale = Math.min(width / 50, height / 52) * ratio;
      ctx.setTransform(
        scale, 0, 0, scale,
        canvas.width / 2 - 32 * scale,
        canvas.height / 2 - 33 * scale,
      );
      ctx.clearRect(-200, -200, 500, 500);

      ctx.fillStyle = ink;
      ctx.beginPath();
      for (const dot of dots) {
        const u = Math.min(1, Math.max(0, (t / GATHER_SECONDS - dot.delay) / (1 - 0.46)));
        const ease = 1 - (1 - u) ** 3;
        const wave = Math.sin(dot.r * 0.42 - t * 1.5);
        const x = dot.fromX + (dot.x - dot.fromX) * ease;
        const y = dot.fromY + (dot.y - dot.fromY) * ease;
        const size = (0.3 + 0.17 * wave) * ease;
        if (size <= 0.02) continue;
        ctx.moveTo(x + size, y);
        ctx.arc(x, y, size, 0, Math.PI * 2);
      }
      ctx.fill();

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(CENTER.x, CENTER.y, 2 + 0.15 * Math.sin(-t * 1.5), 0, Math.PI * 2);
      ctx.fill();
    };

    const tick = (now) => {
      elapsed += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(elapsed);
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (calm.matches) {
        draw(GATHER_SECONDS + 1);
      } else if (visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    watcher.observe(canvas);
    const resizer = new ResizeObserver(() => {
      if (calm.matches) draw(GATHER_SECONDS + 1);
    });
    resizer.observe(canvas);
    document.addEventListener('visibilitychange', update);
    calm.addEventListener('change', update);
    update();

    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      resizer.disconnect();
      document.removeEventListener('visibilitychange', update);
      calm.removeEventListener('change', update);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden='true' />;
}
