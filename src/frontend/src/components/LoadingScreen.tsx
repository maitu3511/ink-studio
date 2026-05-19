import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const steps = [10, 30, 55, 75, 90, 100];
    const timings = [200, 400, 300, 350, 250, 300];
    let elapsed = 0;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    steps.forEach((step, i) => {
      elapsed += timings[i];
      const t = setTimeout(() => setProgress(step), elapsed);
      timeouts.push(t);
    });

    const fadeTimer = setTimeout(() => setFadeOut(true), elapsed + 300);
    const doneTimer = setTimeout(() => onComplete(), elapsed + 700);
    timeouts.push(fadeTimer, doneTimer);

    return () => timeouts.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div
      data-ocid="loading_state"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Ambient background glows */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20 animate-glow-pulse"
          style={{
            background:
              "radial-gradient(circle, rgba(255,0,51,0.6) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-20 animate-glow-pulse"
          style={{
            background:
              "radial-gradient(circle, rgba(0,163,255,0.6) 0%, transparent 70%)",
            animationDelay: "1s",
          }}
        />
      </div>

      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Animated logo mark */}
        <div className="relative w-20 h-20 animate-float">
          <div
            className="absolute inset-0 rounded-full animate-glow-pulse"
            style={{
              background:
                "conic-gradient(from 0deg, #FF0033, #00A3FF, #FF0033)",
              padding: "2px",
            }}
          >
            <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
              <svg
                viewBox="0 0 40 40"
                className="w-10 h-10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M20 4 L34 12 L34 28 L20 36 L6 28 L6 12 Z"
                  stroke="#FF0033"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M20 10 L28 15 L28 25 L20 30 L12 25 L12 15 Z"
                  stroke="#00A3FF"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.7"
                />
                <circle cx="20" cy="20" r="4" fill="#FF0033" />
              </svg>
            </div>
          </div>
        </div>

        {/* Studio name */}
        <div className="text-center">
          <h1
            className="font-display text-4xl font-black tracking-widest uppercase neon-red-glow"
            style={{ color: "#FF0033" }}
          >
            INK STUDIO
          </h1>
          <p className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mt-1">
            Premium Tattoo Artistry
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-64 h-px bg-border relative overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full transition-all duration-300 ease-out"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #FF0033, #00A3FF)",
              boxShadow:
                "0 0 8px rgba(255,0,51,0.8), 0 0 16px rgba(0,163,255,0.5)",
            }}
          />
        </div>

        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
          {progress < 100 ? "Loading Experience..." : "Welcome"}
        </p>
      </div>
    </div>
  );
}
