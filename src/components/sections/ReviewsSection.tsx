import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Rahim Uddin",
    role: "Office Executive",
    initials: "RU",
    text: "My car had a starting problem every single morning. They checked the battery and wiring and fixed it the very same day. It has been running perfectly fine since then.",
  },
  {
    name: "Tanvir Hasan",
    role: "University Student",
    initials: "TH",
    text: "I brought my bike because the pickup felt quite weak. They tuned the engine and adjusted the chain. Now acceleration feels smooth and responsive again.",
  },
  {
    name: "Imran Hossain",
    role: "Delivery Rider",
    initials: "IH",
    text: "The brakes on my car were making a loud noise. They explained the issue clearly and replaced the worn-out parts. Braking feels much safer now.",
  },
] as const;

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-offwhite py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 max-w-2xl">
          <span className="mb-4 inline-block bg-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground">
            What people say
          </span>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-black md:text-6xl">
            Recommended Locally
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real reviews from real customers across town. No bots, no filters.
          </p>
        </div>

        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto scrollbar-hide pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          {REVIEWS.map((r, i) => (
            <ReviewCard key={r.name} review={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review, index }: { review: (typeof REVIEWS)[number]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative min-w-[85%] flex-none snap-center border border-border bg-card p-7 transition-all hover:-translate-y-1.5 hover:shadow-xl md:min-w-0"
    >
      <span className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-red transition-transform duration-300 group-hover:scale-y-100" />
      <Quote className="h-10 w-10 text-red opacity-40 transition-opacity group-hover:opacity-100" />
      <p className="mt-4 text-foreground leading-relaxed">{review.text}</p>
      <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black font-display text-sm font-bold uppercase text-white">
          {review.initials}
        </div>
        <div>
          <div className="font-bold text-black">{review.name}</div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            {review.role}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
