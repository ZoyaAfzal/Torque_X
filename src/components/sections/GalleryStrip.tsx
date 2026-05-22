import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";

const IMAGES = [
  { src: g1, h: "h-72 md:h-96" },
  { src: g2, h: "h-56 md:h-80" },
  { src: g3, h: "h-80 md:h-[28rem]" },
  { src: g4, h: "h-64 md:h-72" },
  { src: g5, h: "h-72 md:h-96" },
];

export function GalleryStrip() {
  return (
    <section id="gallery" className="bg-black text-white">
      {/* CTA */}
      <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl lg:text-8xl"
        >
          Stress-Free
          <br />
          <span className="text-red">Service.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-white/60"
        >
          A quick check-up can save you from big problems. Book a slot today and drive home
          worry-free.
        </motion.p>
        <Link
          to="/booking"
          className="group mt-10 inline-flex items-center gap-2 bg-red px-8 py-5 text-base font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-red/90"
        >
          Book Online
          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      {/* Gallery */}
      <div className="flex flex-wrap justify-center gap-4 px-4 pb-20">
        {IMAGES.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden ${img.h} w-full md:w-64`}
          >
            <img
              src={img.src}
              alt="TorqueX workshop"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-red/0 transition-colors duration-300 group-hover:bg-red/40" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
