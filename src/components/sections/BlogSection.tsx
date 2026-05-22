import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TIP_POSTS } from "@/lib/tips-data";

export function BlogSection() {
  return (
    <section id="blog" className="bg-offwhite py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="mb-4 inline-block bg-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground">
              Tips & Insights
            </span>
            <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-black md:text-6xl">
              Auto Care Tips
            </h2>
            <p className="mt-4 text-muted-foreground">
              Smart, practical advice from working mechanics, straight to your inbox.
            </p>
          </div>
          <Link
            to="/booking"
            className="group inline-flex items-center gap-2 bg-red px-5 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-red/90"
          >
            Ask a Mechanic
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto scrollbar-hide pb-2 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible">
          {TIP_POSTS.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group min-w-[75%] flex-none snap-center md:min-w-0"
            >
              <Link
                to="/tips/$tipId"
                params={{ tipId: p.id }}
                className="block"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-charcoal">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    width={800}
                    height={512}
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground">
                  <span>{p.date}</span>
                  <ArrowUpRight className="h-4 w-4 text-red transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-2 font-display text-xl font-bold uppercase leading-tight tracking-tight text-black transition-colors group-hover:text-red">
                  {p.title}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
