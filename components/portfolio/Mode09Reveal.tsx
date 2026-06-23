"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Project } from "./data";

function RevealCard({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  return (
    <motion.div ref={ref} style={{ y }} className={`relative ${i % 2 === 0 ? "md:translate-y-12" : ""}`}>
      <div className="relative aspect-[3/4] rounded-3xl overflow-hidden group">
        <Image src={p.image} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <p className="font-mono text-xs text-white/60">{p.category}</p>
          <h3 className="font-display text-3xl mt-1">{p.title}</h3>
        </div>
      </div>
    </motion.div>
  );
}

export default function Mode09Reveal({ items }: { items: Project[] }) {
  return <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{items.slice(0, 9).map((p, i) => <RevealCard key={p.id} p={p} i={i} />)}</div>;
}
