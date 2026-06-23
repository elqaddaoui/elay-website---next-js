"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "./data";

export default function Mode01Bento({ items }: { items: Project[] }) {
  const sizes = ["md:col-span-6 md:row-span-2 aspect-[6/7]", "md:col-span-3 aspect-square", "md:col-span-3 aspect-square", "md:col-span-3 aspect-[4/3]", "md:col-span-3 aspect-[4/3]", "md:col-span-6 aspect-[16/9]"];
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-min">
      {items.slice(0, 6).map((p, i) => (
        <motion.a key={p.id} href="#" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
          className={`group relative overflow-hidden rounded-3xl ${sizes[i % sizes.length]}`}>
          <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 100vw, 50vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <p className="font-mono text-xs text-white/60">{p.category} · {p.year}</p>
            <h3 className="font-display text-3xl md:text-4xl mt-1">{p.title}</h3>
          </div>
          <div className="absolute top-5 right-5 h-10 w-10 rounded-full glass grid place-items-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </motion.a>
      ))}
    </div>
  );
}
