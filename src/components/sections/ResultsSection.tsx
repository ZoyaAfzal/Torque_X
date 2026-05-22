import { useEffect, useRef, useState } from "react";
import { motion as motionFramer, AnimatePresence as AnimatePresenceFramer } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import img1 from "@/assets/after-1.jpg";
import img2 from "@/assets/gallery-1.jpg";
import img3 from "@/assets/gallery-4.jpg";

const RESULTS = [
  {
    label: "Result #1",
    title: "1968 Restoration",
    img: img1,
    damageIntensity: "high",
  },
  {
    label: "Result #2",
    title: "Accident Repair",
    img: img2,
    damageIntensity: "extreme",
  },
  {
    label: "Result #3",
    title: "Paint Recovery",
    img: img3,
    damageIntensity: "high",
  },
] as const;

export function ResultsSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="results" className="bg-black py-20 text-white md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-4 inline-block bg-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em]">
              Before / After
            </span>
            <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
              Results That
              <br />
              <span className="text-red">Speak</span>
            </h2>
            <p className="mt-4 max-w-md text-white/60">
              See the transformation. Drag the slider to see how we restore every vehicle to perfection.
            </p>
          </div>

          <div className="flex gap-2">
            {RESULTS.map((r, i) => (
              <button
                key={r.label}
                onClick={() => setActive(i)}
                className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  active === i
                    ? "bg-red text-primary-foreground"
                    : "border border-white/20 text-white/70 hover:border-white"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresenceFramer mode="wait">
          <motionFramer.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <BeforeAfter 
              image={RESULTS[active].img} 
              intensity={RESULTS[active].damageIntensity as "medium" | "high" | "extreme"} 
            />
          </motionFramer.div>
        </AnimatePresenceFramer>
      </div>
    </section>
  );
}

function BeforeAfter({ image, intensity = "high" }: { image: string; intensity?: "medium" | "high" | "extreme" }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const filterMap = {
    medium: "brightness-[0.6] contrast-[1.2] saturate-[0] sepia-[0.3] invert-[0.1] blur-[0.4px]",
    high: "brightness-[0.5] contrast-[1.3] saturate-[0] sepia-[0.4] blur-[0.6px]",
    extreme: "brightness-[0.4] contrast-[1.4] grayscale sepia-[0.5] blur-[1px]",
  };

  const overlayOpacity = {
    medium: "opacity-[0.6]",
    high: "opacity-[0.8]",
    extreme: "opacity-[0.95]",
  };

  useEffect(() => {
    // hint animation
    const t1 = setTimeout(() => setPos(70), 600);
    const t2 = setTimeout(() => setPos(30), 1200);
    const t3 = setTimeout(() => setPos(50), 1800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const update = (clientX: number) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal select-none"
      onMouseDown={(e) => {
        dragging.current = true;
        update(e.clientX);
      }}
      onMouseMove={(e) => dragging.current && update(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => {
        dragging.current = true;
        update(e.touches[0].clientX);
      }}
      onTouchMove={(e) => dragging.current && update(e.touches[0].clientX)}
      onTouchEnd={() => (dragging.current = false)}
    >
      {/* After Image (Furnished/Repaired) */}
      <img
        src={image}
        alt="After"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      
      {/* Before Image (Wrecked/Damaged simulated with filters) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={image}
          alt="Before"
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover ${filterMap[intensity]}`}
        />
        
        {/* Gritty Damage Layer (Scratches & Impact) */}
        <div 
          className={`absolute inset-0 ${overlayOpacity[intensity]} pointer-events-none mix-blend-overlay`}
          style={{
            backgroundImage: `
              linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.1) 41%, transparent 41%),
              linear-gradient(125deg, transparent 45%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0.08) 46%, transparent 46%),
              linear-gradient(35deg, transparent 20%, rgba(0,0,0,0.2) 20%, rgba(0,0,0,0.2) 22%, transparent 22%),
              url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 L10 0 M20 30 L30 20 M50 70 L60 60 M80 90 L90 80' stroke='black' stroke-width='0.5' opacity='0.5'/%3E%3C/svg%3E")
            `,
            backgroundSize: '100% 100%, 100% 100%, 100% 100%, 200px 200px'
          }}
        />

        {/* Surface Grime & Rust */}
        <div 
          className={`absolute inset-0 ${overlayOpacity[intensity]} pointer-events-none mix-blend-multiply`}
          style={{
            backgroundImage: `
              radial-gradient(circle at 30% 20%, rgba(88, 47, 14, 0.6) 0%, transparent 40%),
              radial-gradient(circle at 80% 80%, rgba(139, 69, 19, 0.5) 0%, transparent 50%),
              url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='gritty'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23gritty)' opacity='0.6'/%3E%3C/svg%3E")
            `,
          }}
        />
      </div>

      <div
        className="absolute top-0 h-full w-0.5 bg-white shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-red text-white shadow-2xl transition-transform hover:scale-110">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>

      <span className="absolute bottom-4 left-4 bg-black/70 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
        Wrecked
      </span>
      <span className="absolute bottom-4 right-4 bg-red px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
        Repaired
      </span>
    </div>
  );
}
