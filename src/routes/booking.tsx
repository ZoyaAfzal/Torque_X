import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingSection as BookingFormComponent } from "@/components/sections/BookingSection";

export const Route = createFileRoute("/booking")({
  component: BookingPage,
});

function BookingPage() {
  return (
    <div className="min-h-screen bg-offwhite text-black">
      <AnnouncementBar />
      <Navbar />
      <main className="pt-10">
        <BookingFormComponent />
      </main>
      <Footer />
    </div>
  );
}
