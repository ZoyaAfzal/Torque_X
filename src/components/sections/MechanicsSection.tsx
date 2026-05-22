import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import mechanicsImg from "@/assets/mechanics.jpg";

const FEATURES = [
  {
    title: "Honest Advice",
    desc: "If you don't need the repair, we'll tell you. No upsells, no scare tactics.",
  },
  {
    title: "Friendly Service",
    desc: "Plain-English explanations. Updates by text. Pickup when promised.",
  },
] as const;

export function MechanicsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="mechanics" ref={ref} className="bg-offwhite py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="relative overflow-hidden">
          <motion.img
            src={mechanicsImg}
            alt="Skilled mechanic working on a motorcycle"
            loading="lazy"
            style={{ y }}
            className="h-[520px] w-full object-cover md:h-[640px]"
          />
          <div className="absolute -bottom-2 -right-2 h-24 w-24 bg-red" />
        </div>

        <div className="flex flex-col justify-center">
          <span className="mb-4 inline-block w-fit bg-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground">
            Why choose us
          </span>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-black md:text-6xl">
            Skilled
            <br />
            Mechanics
          </h2>
          <p className="mt-6 max-w-lg text-muted-foreground">
            Our skilled mechanics fix vehicle issues daily from quick checks to complex
            rebuilds. Decades of combined experience, working on cars and bikes from every
            era and make.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group relative border border-border bg-card p-6 transition-colors hover:bg-black hover:text-white"
              >
                <span className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-red transition-transform duration-300 group-hover:scale-y-100" />
                <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground group-hover:text-white/70">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
