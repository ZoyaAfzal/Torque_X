import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, Star } from "lucide-react";
import heroImg from "@/assets/hero-workshop.jpg";

const HEADLINE_WORDS = ["Your", "Local", "Auto", "&", "Bike", "Repair", "Workshop"];

export function HeroSection() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-black">
      <img
        src={heroImg}
        alt="TorqueX mechanic working on car engine with sparks flying"
        className="absolute inset-0 h-full w-full object-cover opacity-80"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-20 md:px-6 md:pb-24">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex w-fit items-center gap-2 bg-red px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          Local Auto & Bike Repair
        </motion.span>

        <h1 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-white text-balance sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem]">
          {HEADLINE_WORDS.map((w, i) => (
            <span key={i} className="mr-3 inline-block overflow-hidden align-bottom">
              <motion.span
                initial={{ clipPath: "inset(100% 0 0 0)", y: 30 }}
                animate={{ clipPath: "inset(0% 0 0 0)", y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-6 max-w-xl text-base text-white/75 md:text-lg"
        >
          Honest mechanics. Straight pricing. Same-day diagnosis for cars and bikes that
          actually run again, built on grease, not buzzwords.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Link
            to="/booking"
            className="group inline-flex items-center gap-2 bg-red px-6 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-all hover:bg-red/90"
          >
            Book Now
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href="#services"
            className="group inline-flex items-center gap-2 border border-white/30 bg-white/5 px-6 py-4 text-sm font-bold uppercase tracking-wider text-white backdrop-blur transition-all hover:bg-white hover:text-black"
          >
            See All Services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-12 flex flex-wrap gap-3"
        >
          <RatingBadge name="ZenZap" score="4.7" />
          <RatingBadge name="Pulse" score="4.8" />
        </motion.div>
      </div>

      <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center text-white/60">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="mt-1 h-5 w-5 animate-bounce-down" />
      </div>
    </section>
  );
}

function RatingBadge({ name, score }: { name: string; score: string }) {
  return (
    <div className="flex items-center gap-3 border border-white/15 bg-white/5 px-4 py-2.5 backdrop-blur">
      <div className="flex h-8 w-8 items-center justify-center bg-red text-[10px] font-bold uppercase text-white">
        {name[0]}
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-wider text-white/60">{name}</div>
        <div className="flex items-center gap-1 text-sm font-bold text-white">
          <Star className="h-3 w-3 fill-red text-red" />
          {score}
        </div>
      </div>
    </div>
  );
}
