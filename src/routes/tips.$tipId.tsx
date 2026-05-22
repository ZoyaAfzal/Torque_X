import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { TIP_POSTS } from "@/lib/tips-data";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, Lightbulb } from "lucide-react";

export const Route = createFileRoute("/tips/$tipId")({
  component: TipDetail,
});

function ServiceDetail() {
  const { tipId } = Route.useParams();
  const tip = TIP_POSTS.find((t) => t.id === tipId);

  if (!tip) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-offwhite p-4 text-center">
        <h1 className="font-display text-4xl font-bold uppercase text-black">Tip Not Found</h1>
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
                  className="mb-4 inline-flex items-center gap-2 bg-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em]"
                >
                  <Lightbulb className="h-3 w-3" />
                  Auto Care Tip
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl lg:text-7xl"
                >
                  {tip.title}
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6 max-w-xl text-lg text-white/70"
                >
                  {tip.subtitle}
                </motion.p>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative aspect-video overflow-hidden border border-white/10"
              >
                <img 
                  src={tip.img} 
                  alt={tip.title} 
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>

        <section className="py-20 md:py-32 bg-white">
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-xl leading-relaxed text-muted-foreground italic border-l-4 border-red pl-6 mb-12">
                "Mechanic's Advice: {tip.content.substring(0, 150)}..."
              </p>
              
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-black mb-8">
                Deep Dive & Best Practices
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                {tip.content.split('. ').map((sentence, idx) => (
                  <p key={idx}>{sentence}.</p>
                ))}
              </div>

              <div className="mt-16 bg-offwhite p-8 md:p-12 border border-border">
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-black mb-6">
                  Quick Maintenance Checklist
                </h3>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {tip.advice.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-bold uppercase tracking-tight text-black">
                      <span className="h-1.5 w-1.5 bg-red" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-16 text-center">
                <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">
                  Still unsure? Let our experts take a look.
                </p>
                <Link 
                  to="/booking"
                  className="inline-flex items-center justify-center bg-black px-12 py-5 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-red"
                >
                  Book a Check-up
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// Fixed function name to match TanStack Route
function TipDetail() {
  return <ServiceDetail />;
}
