import diag from "@/assets/svc-diagnostics.jpg";
import brake from "@/assets/svc-brake.jpg";
import oil from "@/assets/svc-oil.jpg";
import tire from "@/assets/svc-tire.jpg";
import battery from "@/assets/svc-battery.jpg";
import trans from "@/assets/svc-transmission.jpg";

export const SERVICE_DETAILS = [
  {
    id: "service-01",
    name: "Engine Diagnostics",
    title: "Precision Fault Detection",
    desc: "We inspect the engine for power loss causes. Proper diagnosis prevents breakdowns.",
    fullDesc: "Modern vehicles are controlled by complex computer systems. When a warning light appears on your dashboard, it's your car's way of asking for help. We use industry-leading scanners to read error codes and interpret live sensor data, ensuring we fix the root cause, not just the symptom.",
    features: ["OBD-II Scanning", "Live Data Analysis", "Sensor Testing", "Electrical System Check"],
    img: diag,
    cat: "Car • Bike",
  },
  {
    id: "service-02",
    name: "Brake Repair",
    title: "Safety-First Braking Systems",
    desc: "If brakes feel weak or noisy, we'll check and replace parts to restore power.",
    fullDesc: "Your brakes are the most critical safety feature of your vehicle. Whether you're experiencing vibrations, noises, or a 'soft' pedal, our technicians will perform a thorough inspection of pads, rotors, calipers, and lines. We only use high-quality components that meet or exceed OEM standards.",
    features: ["Pad & Rotor Replacement", "Brake Fluid Flush", "Caliper Overhaul", "ABS Diagnostics"],
    img: brake,
    cat: "Car",
  },
  {
    id: "service-03",
    name: "Oil & Filter Change",
    title: "Engine Life Extension",
    desc: "New oil and filters significantly reduce wear. We replace the oil and check for leaks.",
    fullDesc: "Oil is the lifeblood of your engine, reducing friction and carrying away heat. Over time, it breaks down and accumulates contaminants. Our service includes a full drain, new premium filter, and a comprehensive 21-point vehicle inspection to catch small issues early.",
    features: ["Full Synthetic Oil", "OEM-Spec Filters", "Fluid Top-offs", "Leak Inspection"],
    img: oil,
    cat: "Maintenance",
  },
  {
    id: "service-04",
    name: "Tire Rotation & Alignment",
    title: "Handling & Efficiency",
    desc: "Proper alignment extends tire life and improves handling.",
    fullDesc: "Potholes and curbs can easily knock your vehicle out of alignment, causing uneven tire wear and poor handling. We use precision equipment to restore your suspension geometry to factory specs, ensuring a smoother ride and better gas mileage.",
    features: ["4-Wheel Alignment", "Dynamic Balancing", "Tire Rotation", "TPMS Calibration"],
    img: tire,
    cat: "Car • Bike",
  },
  {
    id: "service-05",
    name: "Battery Replacement",
    title: "Reliable Starting Power",
    desc: "We test and replace failing batteries to prevent unexpected breakdowns.",
    fullDesc: "Batteries usually give signs of failure before they die completely. We provide load testing for your battery and verify that your alternator is charging correctly. If a replacement is needed, we stock high-CCA batteries built to withstand extreme temperatures.",
    features: ["Load Testing", "Terminal Cleaning", "Alternator Check", "Battery Disposal"],
    img: battery,
    cat: "Car",
  },
  {
    id: "service-06",
    name: "Transmission Service",
    title: "Smooth Gear Transitions",
    desc: "Full fluid change and inspection to keep your gearbox shifting smoothly.",
    fullDesc: "Transmission repairs are among the most expensive. Regular maintenance, including fluid changes and filter replacements, can prevent overheating and internal wear. We service both automatic and manual transmissions using the correct manufacturer-specified fluids.",
    features: ["Fluid Flush", "Filter Replacement", "Pan Gasket Check", "Shift Performance Test"],
    img: trans,
    cat: "Car",
  },
] as const;
