import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import logo from "@/assets/vige-logo.png";

// Lightweight ambient particles
const embers = Array.from({ length: 10 }, (_, i) => ({
  left: `${20 + ((i * 31) % 60)}%`,
  top: `${30 + ((i * 47) % 50)}%`,
  size: 2 + (i % 2),
  dur: `${2.5 + (i % 3) * 0.8}s`,
  delay: `${(i % 4) * 0.2}s`,
  dx: `${((i % 3) - 1) * 16}px`,
}));

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(25);

  useEffect(() => {
    // Lock body scroll while loader is visible
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Rapid progress sequence for snappy, responsive feel
    const t1 = setTimeout(() => setProgress(65), 140);
    const t2 = setTimeout(() => setProgress(90), 280);

    const startTime = Date.now();
    // Ultra-fast minimum display time: ~500ms for high speed + instant responsiveness
    const minDisplayTime = 520;

    const handleComplete = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minDisplayTime - elapsed);

      setTimeout(() => {
        setProgress(100);
        setTimeout(() => {
          setLoading(false);
          document.body.style.overflow = originalOverflow;
        }, 180);
      }, remaining);
    };

    if (document.readyState === "complete") {
      handleComplete();
    } else {
      window.addEventListener("load", handleComplete, { once: true });
    }

    // Safety fallback: guaranteed exit by 1.2s max under any condition
    const maxTimeout = setTimeout(() => {
      handleComplete();
    }, 1200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(maxTimeout);
      window.removeEventListener("load", handleComplete);
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="vige-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(6px)",
            transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background px-6 select-none will-change-[transform,opacity] transform-gpu supports-[height:100dvh]:h-[100dvh]"
          aria-hidden="true"
        >
          {/* Ambient radial glow backdrop */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklab,var(--primary)_20%,transparent)_0%,transparent_60%)]" />

          {/* Floating ambient embers */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            {embers.map((p, i) => (
              <span
                key={i}
                className="animate-drift absolute rounded-full bg-primary-glow shadow-glow"
                style={
                  {
                    left: p.left,
                    top: p.top,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    opacity: 0.45,
                    animationDuration: p.dur,
                    animationDelay: p.delay,
                    "--dx": p.dx,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          {/* Center Stage: Logo & Speed Loading Animations */}
          <div className="relative flex flex-col items-center justify-center">
            {/* Outer pulsating aurora glow */}
            <motion.div
              animate={{
                scale: [0.92, 1.15, 0.92],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute h-44 w-44 sm:h-56 sm:w-56 md:h-72 md:w-72 rounded-full bg-primary/25 blur-[50px] md:blur-[70px] transform-gpu"
            />

            {/* Inner vibrant glow core */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.9, 0.5],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute h-24 w-24 sm:h-32 sm:w-32 md:h-44 md:w-44 rounded-full bg-primary-glow/35 blur-[30px] transform-gpu"
            />

            {/* Fast cyber orbit ring with smooth tracer */}
            <div className="relative grid place-items-center h-40 w-40 sm:h-52 sm:w-52 md:h-64 md:w-64">
              {/* Subtle guide track */}
              <div className="absolute inset-0 rounded-full border border-primary/20" />

              {/* Segmented reverse tech ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 sm:inset-3 rounded-full border border-dashed border-primary/25 transform-gpu"
              />

              {/* High-speed orbital tracer arc */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full transform-gpu"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, transparent 240deg, var(--primary) 320deg, var(--primary-glow) 360deg)",
                  WebkitMask:
                    "radial-gradient(farthest-side, transparent calc(100% - 2.5px), #fff calc(100% - 2px))",
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 2.5px), #fff calc(100% - 2px))",
                }}
              />

              {/* Orbiting glowing particle head */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 transform-gpu"
              >
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-primary-glow shadow-[0_0_12px_var(--primary-glow)]" />
              </motion.div>

              {/* The Logo Hero with smooth breathing & float */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  scale: [0.96, 1.03, 0.96],
                  y: [0, -4, 0],
                }}
                transition={{
                  opacity: { duration: 0.35, ease: "easeOut" },
                  scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                  y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                }}
                className="relative z-10 flex items-center justify-center p-3 will-change-transform transform-gpu"
              >
                <div className="relative">
                  <img
                    src={logo}
                    alt="Vige.Dr logo"
                    width={584}
                    height={523}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="h-20 w-auto sm:h-24 md:h-28 object-contain drop-shadow-[0_10px_24px_color-mix(in_oklab,var(--primary)_70%,transparent)]"
                  />

                  {/* Fast gleam light sweep across the logo */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen">
                    <motion.div
                      animate={{
                        x: ["-140%", "160%"],
                      }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        repeatDelay: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="h-full w-20 -skew-x-25 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-[3px]"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* High-speed Minimalist Glowing Micro-Progress Bar (Zero text) */}
            <div className="relative mt-6 sm:mt-8 flex flex-col items-center">
              <div className="relative h-[2.5px] w-28 sm:w-36 md:w-44 overflow-hidden rounded-full bg-foreground/10 backdrop-blur-sm">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-primary-glow to-accent"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.22 }}
                />
                <motion.div
                  className="absolute top-0 h-full w-4 -translate-x-full bg-white blur-[2px]"
                  style={{ left: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
