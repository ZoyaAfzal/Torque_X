import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SERVICE_DETAILS } from "@/lib/services-data";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/services/$serviceId")({
  component: ServiceDetail,
});

function ServiceDetail() {
  const { serviceId } = Route.useParams();
  const service = SERVICE_DETAILS.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-offwhite p-4 text-center">
        <h1 className="font-display text-4xl font-bold uppercase text-black">Service Not Found</h1>
        <Link 
          to="/" 
          className="mt-6 inline-flex items-center gap-2 bg-red px-6 py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-red/90"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <AnnouncementBar />
      <Navbar />
      
      <main>
        <div className="bg-black py-12 md:py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <Link 
              to="/" 
              className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/60 hover:text-red transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>
            
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 inline-block bg-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em]"
                >
                  {service.cat}
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl lg:text-7xl"
                >
                  {service.name}
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6 max-w-xl text-lg text-white/70"
                >
                  {service.title}. {service.desc}
                </motion.p>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative aspect-video overflow-hidden border border-white/10"
              >
                <img 
                  src={service.img} 
                  alt={service.name} 
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>

        <section className="py-20 md:py-32 bg-white">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid gap-16 lg:grid-cols-[1fr_0.6fr]">
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-black md:text-4xl">
                    Detailed Overview
                  </h2>
                  <div className="mt-6 h-1 w-20 bg-red" />
                  <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
                    {service.fullDesc}
                  </p>
                </div>
                
                <div className="grid gap-4 sm:grid-cols-2">
                  {service.features.map((f, i) => (
                    <motion.div 
                      key={f}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 border border-border bg-offwhite p-4"
                    >
                      <CheckCircle2 className="h-5 w-5 flex-none text-red" />
                      <span className="text-sm font-bold uppercase tracking-tight">{f}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="h-fit space-y-8 border border-border bg-offwhite p-8 md:p-10 sticky top-24">
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-black">
                  Need this service?
                </h3>
                <p className="text-sm text-muted-foreground">
                  Our expert mechanics are ready to help. Book your appointment now for a same-day diagnosis.
                </p>
                <Link 
                  to="/booking"
                  className="inline-flex w-full items-center justify-center bg-red py-5 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-black"
                >
                  Book Now
                </Link>
                <div className="space-y-4 border-t border-border pt-8">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <span>Availability</span>
                    <span className="text-black">Mon - Sat</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <span>Wait Time</span>
                    <span className="text-black">Usually same-day</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
