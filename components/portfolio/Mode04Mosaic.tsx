"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "./data";

export default function Mode04Mosaic({ items }: { items: Project[] }) {
  return (
    <div className="columns-1 md:columns-3 gap-4 space-y-4">
      {items.map((p, i) => (
        <motion.a key={p.id} href="#" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.06 }}
          className="group block relative break-inside-avoid rounded-2xl overflow-hidden">
          <div className={`relative w-full ${i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`}>
            <Image src={p.image} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/60 transition-colors duration-500" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <p className="font-mono text-xs text-white/70">{p.category}</p>
            <h3 className="font-display text-2xl">{p.title}</h3>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
