import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { CalendarIcon, Clock, Send } from "lucide-react";

export function BookingSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Appointment request sent!", {
        description: "We'll contact you shortly to confirm your slot.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="booking" className="bg-black py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <span className="mb-4 inline-block bg-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground">
              Book a slot
            </span>
            <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
              Schedule Your
              <br />
              <span className="text-red">Service</span>
            </h2>
            <p className="mt-6 max-w-md text-white/60">
              Fill out the form below and our team will get back to you within 2 hours to confirm your appointment.
            </p>

            <div className="mt-12 space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-none items-center justify-center bg-red text-white">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold uppercase text-white">Workshop Hours</h4>
                  <p className="text-sm text-white/60">Mon - Fri: 8:00 AM - 6:00 PM</p>
                  <p className="text-sm text-white/60">Sat: 9:00 AM - 4:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-none items-center justify-center bg-red text-white">
                  <CalendarIcon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold uppercase text-white">Fast Turnaround</h4>
                  <p className="text-sm text-white/60">Same-day diagnosis for most vehicles booked before 10 AM.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:p-10"
          >
            <form onSubmit={handleSubmit} className="grid gap-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-white/70">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required className="bg-white/10 border-white/20 text-white placeholder:text-white/30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-white/70">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required className="bg-white/10 border-white/20 text-white placeholder:text-white/30" />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="vehicle" className="text-xs font-bold uppercase tracking-wider text-white/70">Vehicle Type</Label>
                  <Select required>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select vehicle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="car">Car / Sedan</SelectItem>
                      <SelectItem value="suv">SUV / Truck</SelectItem>
                      <SelectItem value="bike">Motorcycle</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service" className="text-xs font-bold uppercase tracking-wider text-white/70">Service Needed</Label>
                  <Select required>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diag">Diagnostics</SelectItem>
                      <SelectItem value="brakes">Brake Repair</SelectItem>
                      <SelectItem value="oil">Oil Change</SelectItem>
                      <SelectItem value="tires">Tires & Alignment</SelectItem>
                      <SelectItem value="battery">Battery</SelectItem>
                      <SelectItem value="trans">Transmission</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-white/70">Additional Details</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about the issue..." 
                  className="min-h-[120px] bg-white/10 border-white/20 text-white placeholder:text-white/30"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-red py-6 text-sm font-bold uppercase tracking-[0.2em] text-white hover:bg-red/90"
              >
                {isSubmitting ? "Sending..." : "Request Appointment"}
                {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
