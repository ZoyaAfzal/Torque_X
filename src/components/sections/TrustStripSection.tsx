import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";

export function TrustStripSection() {
  const { count, ref } = useCountUp(1600);

  return (
    <section className="border-b border-border bg-offwhite py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 flex items-center gap-4">
            <div className="flex -space-x-3">
              {["bg-red", "bg-steel", "bg-charcoal"].map((bg, i) => (
                <div
                  key={i}
                  className={`h-11 w-11 rounded-full border-2 border-offwhite ${bg} flex items-center justify-center font-display text-xs font-bold uppercase text-white`}
                >
                  {["JL", "MR", "TS"][i]}
                </div>
              ))}
            </div>
            <span className="text-sm font-medium text-muted-foreground">+3,600 people</span>
            <span className="flex items-center gap-1 text-sm font-bold text-black">
              <Star className="h-4 w-4 fill-red text-red" /> 4.7
            </span>
          </div>
          <h2 className="font-display text-4xl font-black uppercase leading-tight tracking-tight md:text-6xl">
            <span ref={ref} className="text-red">
              {count >= 1000 ? `${(count / 1000).toFixed(1)}K` : count}+
            </span>{" "}
            Happy Customers in Central London
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center border-l-4 border-red bg-card p-8 shadow-sm"
        >
          <div className="mb-3 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-red text-red" />
            ))}
          </div>
          <p className="font-display text-xl italic leading-snug text-black md:text-2xl">
            "Brought my car in for a strange knock, they had it diagnosed in 20 minutes and
            back on the road by lunchtime. Honest, fast, fair."
          </p>
          <div className="mt-5">
            <div className="font-bold text-black">Sarah Mitchell</div>
            <div className="text-sm text-muted-foreground">Owner, Mitchell & Co.</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
