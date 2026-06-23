"use client";
import { motion } from "framer-motion";
import { Palette, Code2, Camera, Film, Megaphone, Sofa, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import RevealText from "@/components/ui/RevealText";

const services = [
  { n: "01", title: "Branding", icon: Palette, desc: "Identity systems, naming, guidelines, and brand worlds that compound recognition.", tags: ["Identity", "Naming", "Guidelines", "Strategy"], color: "from-elay-pink to-elay-orange" },
  { n: "02", title: "Web Design", icon: Camera, desc: "Editorial, conversion-focused interfaces that read like cinema and convert like Stripe.", tags: ["UX", "UI", "Design Systems"], color: "from-elay-orange to-elay-yellow" },
  { n: "03", title: "Web Development", icon: Code2, desc: "Performant Next.js, edge-rendered, animation-rich front-ends with rock-solid backends.", tags: ["Next.js", "Headless", "Edge"], color: "from-elay-yellow to-elay-green" },
  { n: "04", title: "Motion Design", icon: Film, desc: "Story-led 2D & 3D motion: launch films, kinetic typography, product reveals.", tags: ["3D", "After Effects", "Reels"], color: "from-elay-green to-elay-cyan" },
  { n: "05", title: "Social Media", icon: Megaphone, desc: "Always-on content systems engineered for reach, retention, and revenue.", tags: ["Strategy", "Content", "Paid"], color: "from-elay-cyan to-elay-blue" },
  { n: "06", title: "Interior Design", icon: Sofa, desc: "Spatial experiences for retail, hospitality, and HQs that translate brand into atmosphere.", tags: ["Retail", "Hospitality", "Offices"], color: "from-elay-blue to-elay-purple" },
];

export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="relative py-32 noise">
      <div className="container">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <p className="font-mono text-xs text-elay-cyan tracking-[0.3em]">▸ 01 — SERVICES</p>
            <h2 className="mt-4 font-display text-6xl md:text-8xl leading-[0.9] max-w-3xl">
              <RevealText>Six disciplines.</RevealText>
              <span className="block italic text-gradient"><RevealText delay={0.2}>One studio.</RevealText></span>
            </h2>
          </div>
          <p className="max-w-sm text-white/60">
            We operate as one unit across brand, product, motion, and space — so every touchpoint tells the same story.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-5 space-y-2">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.n}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group w-full text-left p-5 rounded-2xl transition-all duration-500 border ${active === i ? "glass-strong border-white/20" : "border-white/5 hover:bg-white/5"}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`h-12 w-12 rounded-xl grid place-items-center bg-gradient-to-br ${s.color}`}>
                      <Icon className="h-5 w-5 text-ink" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between">
                        <h3 className="font-display text-2xl">{s.title}</h3>
                        <span className="font-mono text-xs text-white/40">{s.n}</span>
                      </div>
                    </div>
                    <ArrowUpRight className={`h-5 w-5 transition ${active === i ? "text-elay-yellow rotate-0" : "text-white/30 -rotate-45 group-hover:rotate-0"}`} />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="md:col-span-7 relative">
            <div className="sticky top-32">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[4/5] md:aspect-square rounded-3xl glass-strong overflow-hidden p-10 flex flex-col justify-between"
              >
                <div className={`absolute -top-20 -right-20 h-80 w-80 rounded-full blur-3xl bg-gradient-to-br ${services[active].color} opacity-30`} />
                <div className="relative">
                  <p className="font-mono text-xs text-white/50">{services[active].n} / 06</p>
                  <h3 className="mt-2 font-display text-7xl md:text-8xl italic text-gradient">{services[active].title}</h3>
                </div>
                <div className="relative">
                  <p className="text-xl text-white/80 leading-relaxed max-w-md">{services[active].desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {services[active].tags.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
