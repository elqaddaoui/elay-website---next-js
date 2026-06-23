"use client";
import { motion } from "framer-motion";
import { Award, Users, Globe, Rocket } from "lucide-react";
import RevealText from "@/components/ui/RevealText";

const stats = [
  { icon: Rocket, value: "120+", label: "Projects shipped" },
  { icon: Award, value: "48", label: "Awards & mentions" },
  { icon: Users, value: "65", label: "Clients worldwide" },
  { icon: Globe, value: "18", label: "Countries served" },
];

const steps = [
  { n: "01", title: "Discover", desc: "Audits, interviews, market mapping — we earn the brief before we write it." },
  { n: "02", title: "Define", desc: "Strategy, positioning, KPIs — a single page everyone aligns behind." },
  { n: "03", title: "Design", desc: "Identity, interfaces, motion — explored in parallel, polished to film grade." },
  { n: "04", title: "Develop", desc: "Edge-rendered Next.js, design systems, integrations — built to scale." },
  { n: "05", title: "Deploy", desc: "Launch ops, performance, SEO, analytics — release with telemetry." },
  { n: "06", title: "Drive", desc: "Iteration, growth loops, content engines — compound results post-launch." },
];

const clients = ["AURORA", "HELIX", "NOIR", "ORBIT", "VAULT", "PULSE", "ATLAS", "MAISON", "KINTSUGI", "LUMIÈRE", "ECHO", "SOLSTICE"];

export default function Showcase() {
  return (
    <section id="about" className="relative py-32 noise">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <p className="font-mono text-xs text-elay-cyan tracking-[0.3em]">▸ 03 — STUDIO</p>
            <h2 className="mt-4 font-display text-6xl md:text-8xl leading-[0.9]">
              <RevealText>Numbers that</RevealText>
              <span className="block italic text-gradient"><RevealText delay={0.15}>tell stories.</RevealText></span>
            </h2>
          </div>
          <p className="text-white/60 max-w-md">A decade of crafting brands and digital products for ambitious teams across three continents.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 relative overflow-hidden group">
                <Icon className="h-6 w-6 text-elay-yellow mb-6" />
                <p className="font-display text-5xl md:text-6xl text-gradient">{s.value}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-white/50 mt-3">{s.label}</p>
                <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-elay-cyan/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })}
        </div>

        {/* Process timeline */}
        <div className="mb-24">
          <h3 className="font-display text-4xl md:text-5xl mb-10">Our process<span className="text-gradient italic">.</span></h3>
          <div className="grid md:grid-cols-3 gap-4">
            {steps.map((s, i) => (
              <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="group relative p-6 rounded-2xl border border-white/10 hover:border-white/20 transition">
                <div className="flex items-start justify-between mb-4">
                  <span className="font-mono text-xs text-elay-cyan">{s.n}</span>
                  <span className="h-2 w-2 rounded-full bg-elay-yellow" />
                </div>
                <h4 className="font-display text-3xl">{s.title}</h4>
                <p className="text-white/60 mt-2 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Clients */}
        <div>
          <p className="font-mono text-xs text-white/40 tracking-[0.3em] mb-6">TRUSTED BY TEAMS AT</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-x-6 gap-y-8 items-center">
            {clients.map((c) => (
              <div key={c} className="font-display italic text-xl md:text-2xl text-white/40 hover:text-white transition text-center">{c}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
