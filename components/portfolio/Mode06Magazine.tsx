"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "./data";

export default function Mode06Magazine({ items }: { items: Project[] }) {
  return (
    <div className="space-y-24">
      {items.slice(0, 5).map((p, i) => (
        <motion.article key={p.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-15%" }} transition={{ duration: 0.8 }}
          className={`grid md:grid-cols-12 gap-8 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
          <div className="md:col-span-7 [direction:ltr]">
            <div className="relative aspect-[5/4] rounded-3xl overflow-hidden">
              <Image src={p.image} alt={p.title} fill sizes="(max-width:768px) 100vw, 58vw" className="object-cover" />
            </div>
          </div>
          <div className="md:col-span-5 [direction:ltr]">
            <p className="font-mono text-xs text-elay-cyan tracking-[0.25em]">CASE STUDY · {String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 font-display text-5xl md:text-6xl">{p.title}</h3>
            <p className="mt-4 text-white/70 leading-relaxed">{p.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono">{t}</span>)}</div>
            <div className="mt-6 flex items-center gap-6 text-sm text-white/50 font-mono">
              <span>Client · {p.client}</span><span>Year · {p.year}</span><span>{p.category}</span>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
