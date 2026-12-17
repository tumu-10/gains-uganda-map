import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";

interface PreloaderProps {
  onComplete?: () => void;
}

const places = [
  { name: "Gulu", x: 91, y: 47 },
  { name: "Jinja", x: 126, y: 129 },
  { name: "Hoima", x: 69, y: 116 },
  { name: "Mbarara", x: 61, y: 169 },
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    let completionTimer = 0;
    const duration = reduced ? 200 : 1450;
    const started = performance.now();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const tick = (now: number) => {
      const elapsed = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setProgress(Math.round(eased * 100));
      if (elapsed < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        completionTimer = window.setTimeout(() => onComplete?.(), reduced ? 50 : 220);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(completionTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete, reduced]);

  return (
    <motion.div
      role="status"
      aria-label={`Loading Protecting the Gains, ${progress}%`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reduced ? 0.01 : 0.45 } }}
      className="fixed inset-0 z-[100] overflow-hidden bg-hero text-hero-foreground"
    >
      <div className="absolute inset-0 opacity-[0.08]" aria-hidden="true">
        <div className="h-full w-full bg-[linear-gradient(90deg,transparent_49.8%,white_50%,transparent_50.2%),linear-gradient(0deg,transparent_49.8%,white_50%,transparent_50.2%)] bg-[size:72px_72px]" />
      </div>
      <div className="flag-rule absolute inset-x-0 top-0 h-2" />

      <div className="relative mx-auto grid min-h-dvh w-full max-w-5xl items-center gap-8 px-6 py-16 sm:px-10 md:grid-cols-[1fr_0.85fr] md:gap-16">
        <div className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: reduced ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-kicker text-primary"
          >
            Uganda · A national development atlas
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: reduced ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-4xl font-extrabold leading-[1.02] sm:text-5xl lg:text-6xl"
          >
            Protecting<br />the <span className="text-primary">Gains.</span>
          </motion.p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-hero-foreground/65 sm:text-base">
            Bringing the places, people and progress into view.
          </p>

          <div className="mt-8 flex items-end justify-between gap-4" aria-hidden="true">
            <span className="text-xs font-bold uppercase tracking-widest text-hero-foreground/55">Opening the explorer</span>
            <span className="text-3xl font-extrabold tabular-nums text-primary">{progress}%</span>
          </div>
          <div
            className="mt-3 h-1.5 overflow-hidden bg-hero-foreground/15"
            role="progressbar"
            aria-label="Loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div className="flag-rule h-full origin-left transition-[width] duration-100" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[230px] md:order-2 md:max-w-[330px]">
          <svg viewBox="0 0 190 220" className="h-auto w-full overflow-visible" role="img" aria-label="Animated outline of Uganda">
            <motion.path
              d="M70 12 L105 18 L127 35 L151 40 L163 68 L155 89 L174 110 L158 132 L161 157 L140 171 L130 199 L100 207 L76 194 L47 199 L32 174 L20 151 L31 129 L20 107 L32 87 L29 63 L48 48 L48 26 Z"
              fill="hsl(var(--primary) / 0.08)"
              stroke="hsl(var(--primary))"
              strokeWidth="2.5"
              strokeLinejoin="round"
              initial={{ pathLength: reduced ? 1 : 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ pathLength: { duration: reduced ? 0.01 : 1.2, ease: "easeInOut" }, opacity: { duration: 0.2 } }}
            />
            {places.map((place, index) => (
              <motion.g
                key={place.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: reduced ? 0 : 0.35 + index * 0.18, duration: 0.3 }}
                style={{ transformOrigin: `${place.x}px ${place.y}px` }}
              >
                <circle cx={place.x} cy={place.y} r="9" fill="none" stroke="hsl(var(--primary) / 0.35)" />
                <circle cx={place.x} cy={place.y} r="3.5" fill="hsl(var(--primary))" />
                <text x={place.x + 12} y={place.y + 4} fill="hsl(var(--hero-foreground) / 0.7)" fontSize="8" fontFamily="Arial, sans-serif">{place.name}</text>
              </motion.g>
            ))}
          </svg>
          <div className="mt-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-hero-foreground/50">
            <MapPin className="h-3.5 w-3.5 text-primary" /> District by district
          </div>
        </div>
      </div>
    </motion.div>
  );
}
