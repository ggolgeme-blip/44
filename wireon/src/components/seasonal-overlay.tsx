import { useEffect, useMemo, useRef } from "react";
import { useTheme } from "@/hooks/use-theme";

interface Flake {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  opacity: number;
}

function Snowfall() {
  const flakes = useMemo<Flake[]>(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 2 + Math.random() * 5,
      delay: Math.random() * -20,
      duration: 8 + Math.random() * 10,
      drift: -30 + Math.random() * 60,
      opacity: 0.5 + Math.random() * 0.5,
    }));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {flakes.map((f) => (
        <span
          key={f.id}
          style={{
            position: "absolute",
            top: 0,
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
            boxShadow: "0 0 6px rgba(255,255,255,0.6)",
            opacity: f.opacity,
            animation: `wireon-snow-fall ${f.duration}s linear ${f.delay}s infinite`,
            // @ts-expect-error custom property
            "--drift": `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

function SakuraTree() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[3] overflow-hidden" aria-hidden>
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMaxYMax slice"
        className="absolute inset-0 w-full h-full opacity-[0.22]"
        style={{ filter: "drop-shadow(0 0 30px rgba(255,182,193,0.25))" }}
      >
        <defs>
          <radialGradient id="sk-bloom-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(345 90% 88%)" stopOpacity="0.95" />
            <stop offset="65%" stopColor="hsl(340 80% 75%)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="hsl(340 70% 60%)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sk-trunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(20 25% 18%)" />
            <stop offset="100%" stopColor="hsl(20 30% 8%)" />
          </linearGradient>
        </defs>
        {/* Trunk */}
        <path
          d="M1500 900 Q1480 700 1430 540 Q1380 380 1300 280 Q1220 180 1180 140"
          stroke="url(#sk-trunk)"
          strokeWidth="42"
          strokeLinecap="round"
          fill="none"
        />
        {/* Branches */}
        <path d="M1430 540 Q1340 480 1240 470" stroke="url(#sk-trunk)" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M1380 380 Q1260 340 1140 360" stroke="url(#sk-trunk)" strokeWidth="11" fill="none" strokeLinecap="round" />
        <path d="M1300 280 Q1180 250 1060 280" stroke="url(#sk-trunk)" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M1220 180 Q1080 180 940 230" stroke="url(#sk-trunk)" strokeWidth="7" fill="none" strokeLinecap="round" />
        {/* Bloom clusters */}
        {[
          [1180, 140, 240],
          [1060, 200, 220],
          [940, 230, 200],
          [1060, 320, 230],
          [1140, 360, 200],
          [1240, 400, 220],
          [1240, 470, 210],
          [1340, 510, 200],
          [1380, 380, 230],
          [1300, 280, 220],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="url(#sk-bloom-1)" />
        ))}
      </svg>
    </div>
  );
}

interface Petal {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  hue: number;
}

function Sakura() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const petalRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const mouseRef = useRef({ x: -9999, y: -9999, down: false });

  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: 32 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 8 + Math.random() * 10,
        delay: Math.random() * -25,
        duration: 12 + Math.random() * 12,
        hue: 340 + Math.random() * 25,
      })),
    [],
  );

  useEffect(() => {
    function onMove(e: MouseEvent) {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    }
    function onDown(e: MouseEvent) {
      mouseRef.current.down = true;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    }
    function onUp() {
      mouseRef.current.down = false;
    }
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    const RADIUS = 140;
    function tick() {
      const { x: mx, y: my, down } = mouseRef.current;
      const strength = down ? 110 : 60;
      for (let i = 0; i < petalRefs.current.length; i++) {
        const el = petalRefs.current[i];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = cx - mx;
        const dy = cy - my;
        const dist = Math.hypot(dx, dy);
        if (dist < RADIUS && dist > 0.1) {
          const force = (1 - dist / RADIUS) * strength;
          const nx = (dx / dist) * force;
          const ny = (dy / dist) * force;
          el.style.setProperty("--push-x", `${nx}px`);
          el.style.setProperty("--push-y", `${ny}px`);
        } else {
          const cur = parseFloat(el.style.getPropertyValue("--push-x") || "0");
          const cury = parseFloat(el.style.getPropertyValue("--push-y") || "0");
          el.style.setProperty("--push-x", `${cur * 0.9}px`);
          el.style.setProperty("--push-y", `${cury * 0.9}px`);
        }
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <SakuraTree />
      <div
        ref={containerRef}
        className="pointer-events-none fixed inset-0 z-[6] overflow-hidden"
      >
        {petals.map((p, idx) => (
          <span
            key={p.id}
            ref={(el) => {
              petalRefs.current[idx] = el;
            }}
            style={{
              position: "absolute",
              top: 0,
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 0.7,
              background: `radial-gradient(ellipse at 30% 30%, hsl(${p.hue} 90% 88%), hsl(${p.hue} 80% 70%))`,
              borderRadius: "60% 0 60% 0",
              boxShadow: `0 0 4px hsl(${p.hue} 80% 80% / 0.6)`,
              animation: `wireon-sakura-fall ${p.duration}s linear ${p.delay}s infinite`,
              transform: "translate3d(var(--push-x, 0), var(--push-y, 0), 0)",
              transition: "transform 220ms cubic-bezier(.2,.7,.2,1)",
              willChange: "transform",
            }}
          />
        ))}
      </div>
    </>
  );
}

export default function SeasonalOverlay() {
  const { theme } = useTheme();

  if (theme === "frostpunk") return <Snowfall />;
  if (theme === "japanese") return <Sakura />;
  return null;
}
