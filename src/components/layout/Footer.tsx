import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin } from "lucide-react";

const SOCIALS = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 md:px-6">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-3xl font-black uppercase">
                Torque<span className="text-red">X</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Reliable car and motorcycle repair from honest mechanics. Real diagnosis, fair
              prices, on-time pickup.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 transition-all hover:scale-110 hover:bg-red hover:border-red"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Navigation">
            <FooterLink to="/" hash="mechanics">About Us</FooterLink>
            <FooterLink to="/" hash="services">Services</FooterLink>
            <FooterLink to="/booking">Contact Us</FooterLink>
            <FooterLink to="/" hash="reviews">Reviews</FooterLink>
          </FooterCol>

          <FooterCol title="Legal">
            <FooterLink to="#">Terms & Condition</FooterLink>
            <FooterLink to="#">Privacy Policy</FooterLink>
            <FooterLink to="#">License</FooterLink>
          </FooterCol>

          <FooterCol title="Contact Info">
            <li className="text-sm text-white/80">Mon-Fri: 8am-6pm</li>
            <li className="text-sm text-white/80">Sat: 9am-4pm</li>
            <li className="text-sm text-white/80 mt-2">Mountain View, CA</li>
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-center justify-between border-t border-steel pt-8 gap-4">
          <p className="text-xs uppercase tracking-wider text-white/20">
            TorqueX © {new Date().getFullYear()}
          </p>
          <a 
            href="https://axistechgroup.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-red text-right"
          >
            Powered by <span className="text-white/60">AxisTechGroup</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <h4 className="mb-5 font-display text-xs font-bold uppercase tracking-[0.2em] text-red">
        {title}
      </h4>
      <ul className="flex flex-col items-center gap-3">{children}</ul>
    </div>
  );
}

function FooterLink({ to, hash, children }: { to: string; hash?: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        to={to}
        hash={hash}
        className="group relative text-sm font-medium text-white/80 transition-colors hover:text-red"
      >
        <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-red after:transition-transform after:duration-300 group-hover:after:origin-left group-hover:after:scale-x-100">
          {children}
        </span>
      </Link>
    </li>
  );
}
