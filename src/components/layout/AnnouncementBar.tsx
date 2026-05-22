import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

export function AnnouncementBar() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem("torquex-announcement") === "dismissed") setOpen(false);
  }, []);

  const dismiss = () => {
    setOpen(false);
    if (typeof window !== "undefined") {
      localStorage.setItem("torquex-announcement", "dismissed");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 40, opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full overflow-hidden bg-red text-primary-foreground"
        >
          <div className="mx-auto flex h-10 max-w-7xl items-center justify-center px-4 text-xs sm:text-sm">
            {/* Mobile marquee */}
            <div className="sm:hidden w-full overflow-hidden">
              <div className="marquee whitespace-nowrap">
                {Array.from({ length: 2 }).map((_, i) => (
                  <span key={i} className="px-6 font-medium uppercase tracking-wider">
                    Book your appointment online today:{" "}
                    <Link to="/booking" className="font-bold underline">
                      Book Now
                    </Link>
                  </span>
                ))}
              </div>
            </div>
            {/* Desktop slide */}
            <motion.span
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="hidden sm:inline-block font-medium uppercase tracking-wider"
            >
              Book your appointment online today:{" "}
              <Link to="/booking" className="font-bold underline">
                Book Now
              </Link>
            </motion.span>
            <button
              onClick={dismiss}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 transition-colors hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
