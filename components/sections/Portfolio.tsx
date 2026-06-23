"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { projects, categories } from "@/components/portfolio/data";
import Mode01 from "@/components/portfolio/Mode01Bento";
import Mode02 from "@/components/portfolio/Mode02Marquee";
import Mode03 from "@/components/portfolio/Mode03Stack";
import Mode04 from "@/components/portfolio/Mode04Mosaic";
import Mode05 from "@/components/portfolio/Mode05Carousel";
import Mode06 from "@/components/portfolio/Mode06Magazine";
import Mode07 from "@/components/portfolio/Mode07Spotlight";
import Mode08 from "@/components/portfolio/Mode08Timeline";
import Mode09 from "@/components/portfolio/Mode09Reveal";
import Mode10 from "@/components/portfolio/Mode10Gallery";
import RevealText from "@/components/ui/RevealText";

const modes = [
  { id: 1, name: "Bento", desc: "Asymmetric grid" },
  { id: 2, name: "Marquee", desc: "Infinite scroll" },
  { id: 3, name: "Stack", desc: "Scroll-stacked" },
  { id: 4, name: "Mosaic", desc: "Masonry columns" },
  { id: 5, name: "Carousel", desc: "Auto-play slider" },
  { id: 6, name: "Magazine", desc: "Editorial layout" },
  { id: 7, name: "Spotlight", desc: "Index + hero" },
  { id: 8, name: "Timeline", desc: "Chronological" },
  { id: 9, name: "Reveal", desc: "Parallax tiles" },
  { id: 10, name: "Gallery", desc: "Dense grid" },
];

export default function Portfolio() {
  const [mode, setMode] = useState(1);
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => projects.filter((p) =>
    (cat === "All" || p.category === cat) &&
    (q.trim() === "" || `${p.title} ${p.client} ${p.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase()))
  ), [cat, q]);

  const Renderer = [Mode01, Mode02, Mode03, Mode04, Mode05, Mode06, Mode07, Mode08, Mode09, Mode10][mode - 1];

  return (
    <section id="work" className="relative py-32 noise">
      <div className="container">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <p className="font-mono text-xs text-elay-cyan tracking-[0.3em]">▸ 02 — SELECTED WORK</p>
            <h2 className="mt-4 font-display text-6xl md:text-8xl leading-[0.9]">
              <RevealText>A portfolio</RevealText>
              <span className="block italic text-gradient"><RevealText delay={0.15}>in ten dialects.</RevealText></span>
            </h2>
          </div>
          <p className="max-w-sm text-white/60">Switch how you read our work. Ten distinct layouts, one obsession with craft.</p>
        </div>

        {/* Toolbar */}
        <div className="glass rounded-2xl p-3 md:p-4 mb-8 flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="flex-1 flex items-center gap-2 bg-white/5 rounded-xl px-4 h-12 border border-white/10">
            <Search className="h-4 w-4 text-white/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects, clients, tags…" className="flex-1 bg-transparent outline-none text-sm placeholder:text-white/30" />
            {q && <button onClick={() => setQ("")}><X className="h-4 w-4 text-white/40" /></button>}
          </div>
          <button onClick={() => setOpen((s) => !s)} className="h-12 px-5 rounded-xl bg-elay-gradient text-ink text-sm font-medium">
            Mode {String(mode).padStart(2, "0")} · {modes[mode - 1].name}
          </button>
        </div>

        {/* Mode switcher */}
        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden mb-8">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {modes.map((m) => (
                  <button key={m.id} onClick={() => { setMode(m.id); setOpen(false); }}
                    className={`p-4 rounded-2xl text-left transition border ${mode === m.id ? "bg-white/10 border-white/20" : "border-white/5 hover:bg-white/5"}`}>
                    <p className="font-mono text-xs text-white/40">{String(m.id).padStart(2, "0")}</p>
                    <p className="font-display text-xl mt-1">{m.name}</p>
                    <p className="text-xs text-white/50 mt-0.5">{m.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-xs transition border ${cat === c ? "bg-white text-ink border-white" : "border-white/10 text-white/70 hover:bg-white/5"}`}>
              {c}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={mode + cat + q} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}>
            {filtered.length === 0 ? (
              <div className="py-32 text-center text-white/50">No projects match — try another filter.</div>
            ) : <Renderer items={filtered} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
