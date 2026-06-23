"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "./data";

export default function Mode08Timeline({ items }: { items: Project[] }) {
  return (
    <div className="relative pl-6 md:pl-12">
      <div className="absolute left-2 md:left-5 top-2 bottom-2 w-px bg-gradient-to-b from-elay-pink via-elay-cyan to-elay-purple" />
      <div className="space-y-12">
        {items.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="relative grid md:grid-cols-12 gap-6 items-center">
            <span className="absolute -left-[18px] md:-left-[26px] top-3 h-3 w-3 rounded-full bg-elay-yellow ring-4 ring-ink" />
            <p className="md:col-span-2 font-mono text-sm text-white/40">{p.year} · {String(i + 1).padStart(2, "0")}</p>
            <div className="md:col-span-4">
              <h3 className="font-display text-3xl">{p.title}</h3>
              <p className="text-white/60 mt-1 text-sm">{p.category} · {p.client}</p>
            </div>
            <div className="md:col-span-6 relative aspect-[16/9] rounded-2xl overflow-hidden">
              <Image src={p.image} alt={p.title} fill sizes="50vw" className="object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
