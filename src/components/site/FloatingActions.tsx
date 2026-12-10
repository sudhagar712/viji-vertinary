import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { whatsapp } from "@/content/site";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 280);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="fixed right-4 bottom-5 z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6 select-none"
      aria-label="Quick actions"
    >
      {/* Back to Top button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="back-to-top"
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="group relative grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-full border border-border bg-background/85 text-foreground shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:text-primary-glow hover:shadow-glow cursor-pointer"
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-border bg-card/95 px-2.5 py-1 text-xs font-medium text-foreground opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 md:block">
              Back to top
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* WhatsApp Floating Chat Button */}
      <motion.a
        href={whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with Dr. Vijayakumar (${whatsapp.number})`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="group relative grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full bg-gradient-to-tr from-[#128C7E] via-[#25D366] to-[#25D366] text-white shadow-[0_6px_24px_rgba(37,211,102,0.45)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_32px_rgba(37,211,102,0.65)] active:scale-95 cursor-pointer"
      >
        {/* Subtle breathing pulse ring */}
        <span
          className="absolute inset-0 -z-10 rounded-full bg-[#25D366] opacity-30 blur-[6px] transition-all group-hover:blur-md"
          aria-hidden="true"
        />

        {/* WhatsApp Official Icon SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6 sm:h-7 sm:w-7 transition-transform duration-300 group-hover:scale-110"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.02 8.48 7.02 9.7C7.02 10.92 7.91 12.1 8.03 12.26C8.16 12.43 9.77 14.91 12.23 15.97C12.82 16.22 13.27 16.37 13.63 16.49C14.22 16.68 14.76 16.65 15.19 16.59C15.67 16.52 16.65 15.99 16.86 15.41C17.06 14.82 17.06 14.32 17 14.22C16.94 14.12 16.78 14.06 16.54 13.94C16.3 13.82 15.12 13.24 14.9 13.16C14.68 13.08 14.52 13.04 14.36 13.28C14.2 13.52 13.74 14.06 13.6 14.22C13.46 14.38 13.32 14.4 13.08 14.28C12.84 14.16 12.07 13.91 11.15 13.09C10.44 12.45 9.95 11.66 9.81 11.42C9.67 11.18 9.8 11.05 9.92 10.93C10.03 10.82 10.16 10.65 10.28 10.51C10.4 10.37 10.44 10.27 10.52 10.11C10.6 9.95 10.56 9.81 10.5 9.69C10.44 9.57 9.98 8.43 9.78 7.97C9.6 7.51 9.41 7.57 9.27 7.57C9.13 7.57 8.97 7.56 8.81 7.56C8.65 7.56 8.53 7.33 8.53 7.33Z" />
        </svg>

        {/* Hover Tooltip on desktop */}
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-border bg-card/95 px-3 py-1.5 text-xs font-semibold text-foreground opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 md:block">
          Chat on WhatsApp
        </span>
      </motion.a>
    </div>
  );
}

