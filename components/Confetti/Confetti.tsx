"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";

type ConfettiContextType = {
  fireConfetti: () => void;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  delay: number;
};

const COLORS = [
  "#f59e0b",
  "#fbbf24",
  "#0f172a",
  "#10b981",
  "#06b6d4",
  "#f43f5e",
  "#6366f1",
];

const ConfettiContext = createContext<ConfettiContextType | null>(null);

export function ConfettiProvider({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isActive, setIsActive] = useState(false);
  const animationFrameRef = useRef<number | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }, []);

  useEffect(() => {
    window.addEventListener("resize", resizeCanvas);
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      tweenRef.current?.kill();
    };
  }, [resizeCanvas]);

  const fireConfetti = useCallback(() => {
    setIsActive(true);
    resizeCanvas();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = window.innerWidth;
    const particleCount = 300;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: -(Math.random() * 80 + 20),
        vx: (Math.random() - 0.5) * 4.5,
        vy: Math.random() * 2.5 + 2,
        size: Math.random() * 7 + 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        opacity: 1,
        delay: Math.random() * 1.8,
      });
    }

    const state = { time: 0 };

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    tweenRef.current?.kill();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        if (state.time < p.delay) continue;

        p.x += p.vx + Math.sin(state.time * 3 + p.rotation) * 0.45;
        p.y += p.vy;
        p.vy += 0.08;
        p.rotation += p.rotationSpeed;

        if (p.opacity <= 0) continue;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.55);
        ctx.restore();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);

    const totalDuration = 4.2;

    tweenRef.current = gsap.to(state, {
      time: totalDuration,
      duration: totalDuration,
      ease: "none",
      onUpdate: () => {
        if (state.time > 3.0) {
          const fadeProgress = (state.time - 3.0) / 1.2;
          particles.forEach((p) => {
            p.opacity = Math.max(0, 1 - fadeProgress);
          });
        }
      },
      onComplete: () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setIsActive(false);
      },
    });
  }, [resizeCanvas]);

  return (
    <ConfettiContext.Provider value={{ fireConfetti }}>
      {children}
      <canvas
        ref={canvasRef}
        className={`pointer-events-none fixed inset-0 z-9999 h-full w-full ${
          isActive ? "block" : "hidden"
        }`}
      />
    </ConfettiContext.Provider>
  );
}

export function useConfetti() {
  const context = useContext(ConfettiContext);
  if (!context) {
    throw new Error("useConfetti must be used within a ConfettiProvider");
  }
  return context;
}
