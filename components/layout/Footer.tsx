import Link from "next/link";
import { Instagram, Linkedin, Github, ArrowUpRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Marquee from "@/components/ui/Marquee";

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5 noise overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-teal-deep/40 to-ink" />
      <Marquee items={["Branding", "Web Design", "Web Development", "Motion", "Social Media", "Interior Design"]} className="py-10 border-b border-white/5" />

      <div className="container py-20 grid grid-cols-2 md:grid-cols-12 gap-10">
        <div className="col-span-2 md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-md text-white/60 leading-relaxed">
            Elay is a multidisciplinary studio building brands, products, and spaces that move markets — from Casablanca to the world.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Linkedin, Github].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-11 w-11 grid place-items-center rounded-full glass hover:bg-white/10 transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-4">Studio</p>
          <ul className="space-y-2 text-white/80">
            {["About", "Process", "Careers", "Journal"].map((x) => <li key={x}><Link href="#" className="hover:text-elay-cyan transition">{x}</Link></li>)}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-4">Services</p>
          <ul className="space-y-2 text-white/80">
            {["Branding", "Web Design", "Development", "Motion", "Social", "Interior"].map((x) => <li key={x}><Link href="#services" className="hover:text-elay-cyan transition">{x}</Link></li>)}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-4">Get in touch</p>
          <ul className="space-y-2 text-white/80">
            <li><a href="tel:+212626900460" className="hover:text-elay-cyan transition">+212 626 900 460</a></li>
            <li><a href="tel:+212708014480" className="hover:text-elay-cyan transition">+212 708 014 480</a></li>
            <li><a href="mailto:hello@elaydigital.com" className="hover:text-elay-cyan transition">hello@elaydigital.com</a></li>
            <li className="text-white/50">Casablanca · Morocco</li>
          </ul>
          <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-elay-yellow group">
            Start a project <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
          </a>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Elay Digital. All rights reserved.</p>
          <p className="font-mono">Crafted with ✦ in Morocco</p>
        </div>
      </div>

      <div aria-hidden className="relative">
        <p className="select-none font-display text-[22vw] leading-[0.8] text-center text-gradient opacity-10 -mb-[3vw] mask-fade-b">elay</p>
      </div>
    </footer>
  );
}
