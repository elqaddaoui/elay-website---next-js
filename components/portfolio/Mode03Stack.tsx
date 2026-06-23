"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Project } from "./data";

function StackCard({ p, i, total }: { p: Project; i: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  return (
    <div ref={ref} className="sticky top-24" style={{ paddingTop: `${i * 24}px` }}>
      <motion.div style={{ scale }} className="relative h-[60vh] rounded-3xl overflow-hidden glass-strong">
        <Image src={p.image} alt={p.title} fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs text-white/60">{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {p.category}</p>
            <h3 className="font-display text-5xl md:text-7xl mt-2">{p.title}</h3>
          </div>
          <span className="font-mono text-sm text-white/60">{p.year}</span>
        </div>
      </motion.div>
    </div>
  );
}

export default function Mode03Stack({ items }: { items: Project[] }) {
  return <div className="space-y-6">{items.slice(0, 6).map((p, i, arr) => <StackCard key={p.id} p={p} i={i} total={arr.length} />)}</div>;
}
