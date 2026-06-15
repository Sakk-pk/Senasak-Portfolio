import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 768px)").matches) {
      setHidden(true);
      return;
    }

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let raf = 0;

    const move = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      }
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [data-magnetic], input, textarea"));
    };

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const click = (e: MouseEvent) => {
      const id = Date.now();
      setRipples((r) => [...r, { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 650);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("click", click);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("click", click);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={dotRef}
        className="absolute left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-primary"
        style={{ boxShadow: "0 0 12px 2px rgba(255,45,85,0.9)" }}
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 rounded-full border border-primary/60 transition-[width,height,margin,opacity] duration-200"
        style={{
          width: hovering ? 56 : 34,
          height: hovering ? 56 : 34,
          marginLeft: hovering ? -28 : -17,
          marginTop: hovering ? -28 : -17,
          background: "radial-gradient(circle, rgba(255,45,85,0.18), transparent 70%)",
          opacity: hovering ? 1 : 0.7,
        }}
      />
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute rounded-full border border-primary/70"
          style={{
            left: r.x,
            top: r.y,
            width: 10,
            height: 10,
            marginLeft: -5,
            marginTop: -5,
            animation: "cursor-ripple 0.65s ease-out forwards",
          }}
        />
      ))}
      <style>{`
        @keyframes cursor-ripple {
          to { width: 90px; height: 90px; margin-left: -45px; margin-top: -45px; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
