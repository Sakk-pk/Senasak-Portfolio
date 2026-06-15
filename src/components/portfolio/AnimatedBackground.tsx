import { useEffect, useRef } from "react";

interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
}
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  ember: boolean;
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const mouse = { x: w / 2, y: h / 2, active: false };

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const dropCount = Math.min(140, Math.floor(w / 12));
    const drops: Drop[] = Array.from({ length: dropCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 8 + Math.random() * 18,
      speed: 2 + Math.random() * 4,
    }));

    const partCount = Math.min(70, Math.floor(w / 22));
    const particles: Particle[] = Array.from({ length: partCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(0.2 + Math.random() * 0.6),
      size: 0.6 + Math.random() * 2.4,
      alpha: 0.2 + Math.random() * 0.6,
      ember: Math.random() > 0.6,
    }));

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => (mouse.active = false);

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);

      // rain
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (const d of drops) {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 1, d.y + d.len);
        ctx.stroke();
        d.y += d.speed * 2.2;
        d.x -= d.speed * 0.25;
        if (d.y > h) {
          d.y = -d.len;
          d.x = Math.random() * w;
        }
      }

      // particles + embers, attracted to cursor
      for (const p of particles) {
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            const f = (1 - dist / 220) * 0.06;
            p.vx += (dx / dist) * f;
            p.vy += (dy / dist) * f;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy = p.vy * 0.98 - 0.004;

        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const color = p.ember ? "255,92,122" : "255,45,85";
        ctx.beginPath();
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        grd.addColorStop(0, `rgba(${color},${p.alpha})`);
        grd.addColorStop(1, `rgba(${color},0)`);
        ctx.fillStyle = grd;
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);
    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* ambient gradient glows */}
      <div
        className="absolute -left-40 top-0 h-[60vh] w-[60vh] rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(255,45,85,0.35), transparent 70%)" }}
      />
      <div
        className="absolute -right-40 top-1/3 h-[55vh] w-[55vh] rounded-full opacity-30 blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(184,0,58,0.4), transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-1/2 h-[40vh] w-[80vh] -translate-x-1/2 rounded-full opacity-25 blur-[150px]"
        style={{ background: "radial-gradient(circle, rgba(255,92,122,0.3), transparent 70%)" }}
      />
      {/* moving light ray */}
      <div
        className="absolute left-1/4 top-0 h-[140%] w-[2px] rotate-12 opacity-30 animate-pulse-glow"
        style={{ background: "linear-gradient(180deg, transparent, rgba(255,45,85,0.6), transparent)" }}
      />
      {/* fog layer */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, transparent 40%, rgba(5,5,5,0.6) 100%)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* grain / vignette */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 120% at 50% 50%, transparent 55%, rgba(0,0,0,0.85))" }}
      />
    </div>
  );
}
