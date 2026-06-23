"use client";
import Image from "next/image";
import type { Project } from "./data";

export default function Mode02Marquee({ items }: { items: Project[] }) {
  const row1 = items.slice(0, 6);
  const row2 = items.slice(6, 12);
  return (
    <div className="space-y-6 overflow-hidden">
      {[row1, row2].map((row, idx) => (
        <div key={idx} className="relative overflow-hidden">
          <div className={`flex gap-6 ${idx === 0 ? "animate-marquee" : "animate-marquee [animation-direction:reverse]"}`} style={{ width: "max-content" }}>
            {[...row, ...row].map((p, i) => (
              <a key={`${p.id}-${i}`} href="#" className="group relative w-[420px] h-[260px] rounded-2xl overflow-hidden shrink-0">
                <Image src={p.image} alt={p.title} fill sizes="420px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-mono text-xs text-white/60">{p.category}</p>
                  <h3 className="font-display text-2xl">{p.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
