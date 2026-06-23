"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import type { Project } from "./data";

export default function Mode07Spotlight({ items }: { items: Project[] }) {
  const [active, setActive] = useState(0);
  const a = items[active];
  return (
    <div className="grid md:grid-cols-2 gap-8 items-stretch">
      <div className="relative rounded-3xl overflow-hidden min-h-[500px]">
        <AnimatePresence mode="wait">
          <motion.div key={a.id} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
            <Image src={a.image} alt={a.title} fill sizes="50vw" className="object-cover" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${a.color}33, transparent 60%)` }} />
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-6 left-6 right-6">
          <AnimatePresence mode="wait">
            <motion.div key={a.id} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.4 }}>
              <p className="font-mono text-xs text-white/70">{a.category} · {a.year}</p>
              <h3 className="font-display text-5xl mt-1">{a.title}</h3>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <ul className="space-y-1">
        {items.slice(0, 8).map((p, i) => (
          <li key={p.id}>
            <button onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}
              className={`group w-full flex items-center justify-between gap-4 py-5 px-4 border-b border-white/10 text-left transition ${active === i ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"}`}>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-white/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl md:text-3xl">{p.title}</span>
              </div>
              <span className="font-mono text-xs text-white/50">{p.category}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
