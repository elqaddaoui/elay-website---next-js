"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "Studio" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}
      >
        <div className="container">
          <div className={`flex items-center justify-between rounded-full px-4 md:px-6 py-3 transition-all duration-500 ${scrolled ? "glass-strong" : "bg-transparent"}`}>
            <Link href="#home" aria-label="Elay home"><Logo /></Link>
            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="group relative px-4 py-2 text-sm text-white/70 hover:text-white transition">
                  <span>{l.label}</span>
                  <span className="absolute left-4 right-4 -bottom-px h-px bg-elay-gradient origin-left scale-x-0 group-hover:scale-x-100 transition-transform" />
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Button variant="gradient" size="sm" className="hidden md:inline-flex" asChild>
                <a href="#contact">Start a project</a>
              </Button>
              <button aria-label="Menu" onClick={() => setOpen(true)} className="md:hidden h-10 w-10 grid place-items-center rounded-full glass">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[120] bg-ink/95 backdrop-blur-xl md:hidden">
            <div className="container py-6 flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Close" className="h-10 w-10 grid place-items-center rounded-full glass"><X className="h-5 w-5" /></button>
            </div>
            <nav className="container mt-12 flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.07 }}
                  className="font-display text-6xl py-2 text-gradient">{l.label}</motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
