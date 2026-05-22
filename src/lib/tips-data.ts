import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";
import b4 from "@/assets/blog-4.jpg";

export const TIP_POSTS = [
  {
    id: "tip-01",
    title: "Signs Your Car Battery May Fail",
    subtitle: "Avoid getting stranded with these early warning signs.",
    date: "April 13, 2026",
    img: b1,
    content: "A dead battery is one of the most common reasons for vehicle breakdowns. By paying attention to how your car starts and behaves, you can often predict a failure before it happens. Look for slow engine cranking, dim headlights when the engine is idling, and a battery warning light on your dashboard. If your battery is more than 3 years old, it's time for a professional load test.",
    advice: [
      "Check for corrosion on terminals",
      "Listen for slow cranking",
      "Notice dim interior lights",
      "Test voltage regularly"
    ]
  },
  {
    id: "tip-02",
    title: "When to Change Your Engine Oil?",
    subtitle: "The lifeblood of your engine needs regular attention.",
    date: "April 13, 2026",
    img: b2,
    content: "Engine oil reduces friction and carries heat away from critical internal components. Over time, oil breaks down and loses its lubricating properties. While many modern cars can go 7,500 to 10,000 miles between changes, severe driving conditions (like heavy traffic or extreme heat) require more frequent intervals. Always use the manufacturer-recommended viscosity for optimal protection.",
    advice: [
      "Follow the maintenance minder",
      "Check oil level monthly",
      "Use synthetic for better protection",
      "Replace filter every time"
    ]
  },
  {
    id: "tip-03",
    title: "Never Ignore Warning Lights",
    subtitle: "Your car is trying to tell you something important.",
    date: "April 13, 2026",
    img: b3,
    content: "Dashboard warning lights are your first line of defense against major repairs. A 'Check Engine' light could be as simple as a loose gas cap or as serious as a failing catalytic converter. Red lights typically indicate immediate danger (like low oil pressure or overheating), while yellow lights suggest a system needs attention soon. Prompt diagnosis saves money and prevents safety hazards.",
    advice: [
      "Red means STOP immediately",
      "Yellow means schedule service",
      "Get codes scanned for free",
      "Check owner's manual for meanings"
    ]
  },
  {
    id: "tip-04",
    title: "Brake Noise, Causes and Fixes",
    subtitle: "Squealing or grinding is a signal for safety.",
    date: "April 13, 2026",
    img: b4,
    content: "Your brakes are designed to make noise when the pads are getting low. A high-pitched squeal is often caused by a small metal wear indicator hitting the rotor. Grinding sounds, however, usually mean the pads are completely gone and metal is rubbing on metal, this is a safety emergency. Vibrations during braking can indicate warped rotors. Don't compromise on your stopping power.",
    advice: [
      "Squealing = worn pads",
      "Grinding = metal on metal",
      "Vibration = warped rotors",
      "Check fluid levels regularly"
    ]
  },
] as const;
