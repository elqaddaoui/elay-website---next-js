"use client";
import { motion } from "framer-motion";
import { Lightbulb, Target, Cpu, TrendingUp } from "lucide-react";
import RevealText from "@/components/ui/RevealText";

const pillars = [
  { icon: Lightbulb, title: "Creativity", desc: "We start with the boldest idea, then engineer it into reality.", color: "from-elay-pink to-elay-orange", n: "01" },
  { icon: Target, title: "Strategy", desc: "Every pixel answers to a KPI. Beauty with a thesis.", color: "from-elay-orange to-elay-yellow", n: "02" },
  { icon: Cpu, title: "Technology", desc: "Edge-rendered, animation-rich, AI-augmented — built for 2030.", color: "from-elay-green to-elay-cyan", n: "03" },
  { icon: TrendingUp, title: "Results", desc: "Conversion, retention, recognition — measured and compounded.", color: "from-elay-cyan to-elay-purple", n: "04" },
];

export default function WhyElay() {
  return (
    <section className="relative py-32 noise">
      <div className="container">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-7">
            <p className="font-mono text-xs text-elay-cyan tracking-[0.3em]">▸ 04 — WHY ELAY</p>
            <h2 className="mt-4 font-display text-6xl md:text-8xl leading-[0.9]">
              <RevealText>Four pillars.</RevealText>
              <span className="block italic text-gradient"><RevealText delay={0.15}>Zero compromise.</RevealText></span>
            </h2>
          </div>
          <p className="md:col-span-5 text-white/60 self-end">We don't pick between art, strategy, code, and growth. We do all four — to a standard most studios reserve for one.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div key={p.n} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group relative p-8 md:p-10 rounded-3xl glass overflow-hidden">
                <div className={`absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gradient-to-br ${p.color} opacity-10 blur-3xl group-hover:opacity-30 transition-opacity duration-700`} />
                <div className="relative">
                  <div className="flex items-start justify-between mb-12">
                    <div className={`h-14 w-14 rounded-2xl grid place-items-center bg-gradient-to-br ${p.color}`}><Icon className="h-6 w-6 text-ink" /></div>
                    <span className="font-mono text-xs text-white/40">{p.n} / 04</span>
                  </div>
                  <h3 className="font-display text-5xl md:text-6xl">{p.title}</h3>
                  <p className="mt-3 text-white/70 max-w-md">{p.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
