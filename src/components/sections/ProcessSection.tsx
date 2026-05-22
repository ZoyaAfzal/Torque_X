import { motion } from "framer-motion";
import { Check } from "lucide-react";

const STEPS = [
  {
    n: "Step 1",
    title: "Contact & Book",
    checks: [
      "Confirm availability quickly",
      "Contact via call or WhatsApp",
      "Ask basic price estimate",
    ],
  },
  {
    n: "Step 2",
    title: "Inspect & Repair",
    checks: [
      "Fault explanation and repair plan",
      "Get cost approval first",
      "Use the right tools for repairs",
    ],
  },
  {
    n: "Step 3",
    title: "Test & Pickup",
    checks: [
      "Customer notified when ready",
      "Review completed work",
      "Pay and drive away safely",
    ],
  },
] as const;

export function ProcessSection() {
  return (
    <section id="description" className="bg-offwhite py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block bg-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground">
            How it works
          </span>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-black md:text-6xl">
            Simple Service Process
          </h2>
          <p className="mt-4 text-muted-foreground">
            Drop by anytime. Our mechanics keep you updated at every step.
          </p>
        </div>

        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute left-0 right-0 top-6 hidden h-px bg-steel/40 md:block"
          />
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <StepCard key={s.n} step={s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, index }: { step: (typeof STEPS)[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="relative flex justify-center md:block md:justify-start">
        <motion.div
          whileInView={{ scale: [1, 1.4, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.15 }}
          className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-red text-primary-foreground shadow-lg"
        >
          <span className="font-display text-lg font-bold">{index + 1}</span>
          <span className="absolute inset-0 rounded-full ring-4 ring-red/20" />
        </motion.div>
      </div>

      <div className="border border-border bg-card p-6 md:p-8">
        <div className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-red">
          {step.n}
        </div>
        <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-black md:text-3xl">
          {step.title}
        </h3>
        <ul className="mt-5 flex flex-col gap-3">
          {step.checks.map((c, ci) => (
            <motion.li
              key={c}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.2 + ci * 0.08 }}
              className="flex items-start gap-3 text-sm text-foreground"
            >
              <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center bg-red text-primary-foreground">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {c}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
