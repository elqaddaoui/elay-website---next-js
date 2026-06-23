"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "./data";

export default function Mode10Gallery({ items }: { items: Project[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {items.map((p, i) => (
        <motion.a key={p.id} href="#" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
          className="group relative aspect-square rounded-2xl overflow-hidden">
          <Image src={p.image} alt={p.title} fill sizes="25vw" className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-ink/40 group-hover:bg-ink/10 transition-colors" />
          <div className="absolute inset-x-0 bottom-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
            <p className="font-mono text-[10px] text-white/70">{p.category}</p>
            <h3 className="font-display text-lg leading-tight">{p.title}</h3>
          </div>
          <span className="absolute top-2 left-2 font-mono text-[10px] text-white/60">{String(i + 1).padStart(2, "0")}</span>
        </motion.a>
      ))}
    </div>
  );
}
