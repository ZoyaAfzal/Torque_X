import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { SERVICE_DETAILS } from "@/lib/services-data";

export function ServicesSection() {
  return (
    <section id="services" className="bg-offwhite py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 md:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <span className="mb-4 inline-block bg-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground">
            What we do
          </span>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-black md:text-6xl lg:text-7xl">
            Our
            <br />
            Services
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Full-service auto and motorcycle workshop. From quick check-ups to major rebuilds,
            we handle it all under one roof.
          </p>
        </div>

        <div className="flex flex-col">
          {SERVICE_DETAILS.map((s, i) => (
            <ServiceRow key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ service, index }: { service: (typeof SERVICE_DETAILS)[number]; index: number }) {
  return (
    <Link 
      to="/services/$serviceId" 
      params={{ serviceId: service.id }}
      className="block outline-none"
    >
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="group relative grid grid-cols-[1fr_auto] gap-6 border-t border-steel/20 py-8 transition-colors hover:bg-[oklch(0.94_0.02_25)] md:py-10 cursor-pointer"
      >
        <span className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-red transition-transform duration-300 group-hover:scale-y-100" />

        <div className="md:pl-6">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-display text-sm font-bold text-muted-foreground">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="inline-block border border-red px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red transition-colors group-hover:bg-red group-hover:text-primary-foreground">
              {service.cat}
            </span>
          </div>
          <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-black md:text-4xl">
            {service.name}
          </h3>
          <p className="mt-3 max-w-md text-sm text-muted-foreground md:text-base">
            {service.desc}
          </p>
        </div>

        <div className="h-24 w-24 overflow-hidden md:h-32 md:w-32">
          <img
            src={service.img}
            alt={service.name}
            loading="lazy"
            width={400}
            height={400}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </motion.article>
    </Link>
  );
}
