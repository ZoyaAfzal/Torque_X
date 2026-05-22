import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Menu, Wrench, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About Us", href: "/", hash: "mechanics" },
  { label: "Services", href: "/", hash: "services" },
  { label: "Reviews", href: "/", hash: "reviews" },
];

const PAGES_LINKS = [
  { label: "How it works", href: "/", hash: "description" },
  { label: "Results", href: "/", hash: "results" },
  { label: "Gallery", href: "/", hash: "gallery" },
  { label: "Blog", href: "/", hash: "blog" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-background/95 backdrop-blur transition-all ${
        scrolled ? "border-b border-border shadow-sm" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center bg-red text-primary-foreground">
            <Wrench className="h-5 w-5" />
          </span>
          <span className="font-display text-2xl font-black uppercase tracking-tight text-black">
            Torque<span className="text-red">X</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.hash} to={l.href} hash={l.hash}>
              {l.label}
            </NavLink>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setPagesOpen(true)}
            onMouseLeave={() => setPagesOpen(false)}
          >
            <button className="group inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-black">
              Pages
              <span className="text-xs">▾</span>
            </button>
            <AnimatePresence>
              {pagesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
                  animate={{ opacity: 1, y: 0, scaleY: 1 }}
                  exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
                  style={{ transformOrigin: "top" }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
                >
                  <div className="min-w-44 border border-border bg-card shadow-xl">
                    {PAGES_LINKS.map((p) => (
                      <Link
                        key={p.hash}
                        to={p.href}
                        hash={p.hash}
                        className="block px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-red hover:text-primary-foreground"
                      >
                        {p.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <NavLink to="/booking">Contact</NavLink>
        </nav>

        {/* CTA */}
        <Link
          to="/booking"
          className="group hidden items-center gap-2 bg-red px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-red/90 lg:inline-flex"
        >
          Book Now
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        {/* Mobile menu */}
        <button
          aria-label="Open menu"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex items-center justify-center p-2 lg:hidden"
        >
          <Menu className="h-6 w-6 text-black" />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/60"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.35 }}
              className="fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85%] flex-col bg-black p-6 text-primary-foreground"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-2xl font-black uppercase">
                  Torque<span className="text-red">X</span>
                </span>
                <button onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {[...NAV_LINKS, ...PAGES_LINKS, { label: "Contact", href: "/booking" }].map((l) => (
                  <Link
                    key={l.hash || l.href}
                    to={l.href || (l as any).to}
                    hash={l.hash}
                    onClick={() => setDrawerOpen(false)}
                    className="border-b border-white/10 py-4 font-display text-2xl font-bold uppercase tracking-wide transition-colors hover:text-red"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <Link
                to="/booking"
                onClick={() => setDrawerOpen(false)}
                className="mt-auto inline-flex items-center justify-center gap-2 bg-red px-5 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground"
              >
                Book Now <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ to, hash, children }: { to: string; hash?: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      hash={hash}
      onClick={() => {
        if (to === "/") window.scrollTo(0, 0);
      }}
      className="relative text-sm font-semibold uppercase tracking-wider text-black after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:bg-red after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
    >
      {children}
    </Link>
  );
}
