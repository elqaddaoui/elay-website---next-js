"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Sparkles, Play } from "lucide-react";
import GradientBlob from "@/components/ui/GradientBlob";
import MagneticButton from "@/components/ui/MagneticButton";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen pt-32 overflow-hidden noise">
      <GradientBlob className="-top-32 -left-20 h-[420px] w-[420px] bg-elay-pink/30" />
      <GradientBlob className="top-20 right-0 h-[520px] w-[520px] bg-elay-blue/30" delay={0.2} />
      <GradientBlob className="bottom-0 left-1/3 h-[420px] w-[420px] bg-elay-purple/25" delay={0.4} />

      <div className="absolute inset-0 -z-10 bg-grid-fade opacity-40" style={{ backgroundSize: "60px 60px" }} />

      <motion.div style={{ y, opacity }} className="container relative">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono tracking-wider">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-elay-green opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-elay-green" />
          </span>
          AVAILABLE · Q3 · 2026
        </motion.div>

        <h1 className="mt-8 font-display text-[14vw] md:text-[10vw] leading-[0.9] tracking-tighter">
          <span className="block">
            {"Designing".split("").map((c, i) => (
              <motion.span key={i} initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 + i * 0.04, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="inline-block">{c}</motion.span>
            ))}
          </span>
          <span className="block italic text-gradient">
            {"the future,".split("").map((c, i) => (
              <motion.span key={i} initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 + i * 0.04, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="inline-block">{c === " " ? "\u00A0" : c}</motion.span>
            ))}
          </span>
          <span className="block">
            {"one pixel.".split("").map((c, i) => (
              <motion.span key={i} initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.0 + i * 0.04, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="inline-block">{c === " " ? "\u00A0" : c}</motion.span>
            ))}
          </span>
        </h1>

        <div className="mt-12 grid md:grid-cols-2 gap-10 items-end">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="max-w-xl text-lg text-white/70 leading-relaxed">
            Elay is a multidisciplinary studio engineering brands, websites, motion, and spaces for ambitious teams. We turn ideas into systems that compound.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }} className="flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button variant="gradient" size="lg" asChild>
                <a href="#contact"><Sparkles className="h-4 w-4" /> Start a project</a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button variant="ghost" size="lg" asChild>
                <a href="#work"><Play className="h-4 w-4" /> See our work</a>
              </Button>
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-24 flex items-center gap-8 flex-wrap">
          {[["120+", "Projects shipped"], ["48", "Awards & mentions"], ["18", "Countries served"], ["99%", "Client retention"]].map(([k, v]) => (
            <div key={k} className="flex items-baseline gap-3">
              <span className="font-display text-4xl text-gradient">{k}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-white/40 max-w-[120px]">{v}</span>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="absolute bottom-8 right-6 flex flex-col items-center gap-2 text-xs font-mono text-white/40">
          <ArrowDown className="h-4 w-4 animate-bounce" /> Scroll
        </motion.div>
      </motion.div>
    </section>
  );
}
