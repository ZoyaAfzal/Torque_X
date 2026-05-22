import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStripSection } from "@/components/sections/TrustStripSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { MechanicsSection } from "@/components/sections/MechanicsSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { GalleryStrip } from "@/components/sections/GalleryStrip";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "TorqueX Auto Repair — Honest Work. Real Results." },
      {
        name: "description",
        content:
          "Local auto and motorcycle repair workshop. Engine diagnostics, brakes, oil, tires, batteries and transmission service. Honest mechanics, fast turnaround.",
      },
      { property: "og:title", content: "TorqueX Auto Repair" },
      {
        property: "og:description",
        content: "Your local auto & bike repair workshop. Honest work. Real results.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-offwhite text-black">
      <AnnouncementBar />
      <Navbar />
      <main>
        <HeroSection />
        <TrustStripSection />
        <ServicesSection />
        <ResultsSection />
        <ProcessSection />
        <ReviewsSection />
        <MechanicsSection />
        <BlogSection />
        <GalleryStrip />
      </main>
      <Footer />
    </div>
  );
}
