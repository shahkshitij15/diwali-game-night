import { useEffect, useRef, useState } from "react";

export function Diya({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden>
      <defs>
        <radialGradient id="flame" cx="50%" cy="70%" r="60%">
          <stop offset="0%" stopColor="var(--color-foreground)" />
          <stop offset="45%" stopColor="var(--color-gold)" />
          <stop offset="100%" stopColor="var(--color-saffron)" />
        </radialGradient>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-gold)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="40" r="38" fill="url(#halo)" />
      <g className="animate-flicker">
        <path d="M60 10 C72 30 70 50 60 58 C50 50 48 30 60 10Z" fill="url(#flame)" />
      </g>
      <path d="M12 66 Q60 64 108 66 Q100 100 60 104 Q20 100 12 66Z" fill="var(--color-saffron)" />
      <path d="M12 66 Q60 72 108 66" stroke="var(--color-gold)" strokeWidth="4" fill="none" />
      <circle cx="40" cy="84" r="4" fill="var(--color-gold)" />
      <circle cx="60" cy="88" r="4" fill="var(--color-gold)" />
      <circle cx="80" cy="84" r="4" fill="var(--color-gold)" />
    </svg>
  );
}

export function Garland() {
  const flowers = Array.from({ length: 28 });
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-between px-2" aria-hidden>
      {flowers.map((_, i) => {
        const y = Math.sin((i / (flowers.length - 1)) * Math.PI * 6) * 10 + 14;
        return (
          <div key={i} className="flex flex-col items-center" style={{ transform: `translateY(${y}px)` }}>
            <div className={`h-9 w-9 rounded-full ${i % 2 ? "bg-marigold" : "bg-saffron"} shadow-[inset_0_-6px_10px_rgba(0,0,0,.25)]`} />
            {i % 4 === 0 && <div className="h-10 w-1 bg-gold/70" />}
            {i % 4 === 0 && <div className="h-5 w-5 rounded-full bg-saffron" />}
          </div>
        );
      })}
    </div>
  );
}

export function Rangoli({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`pointer-events-none absolute h-72 w-72 opacity-60 ${className}`} aria-hidden>
      <g fill="none" strokeWidth="3">
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="55" rx="16" ry="45" stroke={i % 2 ? "var(--color-gold)" : "var(--color-saffron)"} transform={`rotate(${i * 30} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="22" stroke="var(--color-gold)" />
        <circle cx="100" cy="100" r="92" stroke="var(--color-marigold)" strokeDasharray="4 10" />
      </g>
      <circle cx="100" cy="100" r="9" fill="var(--color-saffron)" />
    </svg>
  );
}

export function Sparkles({ count = 40 }: { count?: number }) {
  const [dots, setDots] = useState<{ x: number; y: number; d: number; s: number }[]>([]);
  useEffect(() => {
    setDots(Array.from({ length: count }, () => ({ x: Math.random() * 100, y: Math.random() * 100, d: Math.random() * 3, s: 4 + Math.random() * 8 })));
  }, [count]);
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {dots.map((p, i) => (
        <span key={i} className="animate-twinkle absolute rounded-full bg-gold glow-gold"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, animationDelay: `${p.d}s` }} />
      ))}
    </div>
  );
}

export function Fireworks({ intensity = 1 }: { intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const hues = [45, 30, 15, 55, 0, 330];
    type P = { x: number; y: number; vx: number; vy: number; life: number; h: number };
    let ps: P[] = [];
    let raf = 0;
    let t = 0;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const burst = () => {
      const x = c.width * (0.15 + Math.random() * 0.7);
      const y = c.height * (0.12 + Math.random() * 0.4);
      const h = hues[Math.floor(Math.random() * hues.length)] ?? 45;
      for (let i = 0; i < 70; i++) {
        const a = (i / 70) * Math.PI * 2;
        const sp = 2 + Math.random() * 4;
        ps.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, h });
      }
    };
    const loop = () => {
      t++;
      if (t % Math.round(55 / intensity) === 0) burst();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.globalCompositeOperation = "lighter";
      ps = ps.filter((p) => p.life > 0);
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.012;
        ctx.fillStyle = `hsla(${p.h},100%,65%,${p.life})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    burst();
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [intensity]);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
