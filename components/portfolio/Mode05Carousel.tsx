"use client";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";
import type { Project } from "./data";

export default function Mode05Carousel({ items }: { items: Project[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center" }, [Autoplay({ delay: 4500, stopOnInteraction: false })]);
  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  return (
    <div className="relative">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {items.map((p) => (
            <div key={p.id} className="relative flex-[0_0_85%] md:flex-[0_0_60%] mr-4">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden">
                <Image src={p.image} alt={p.title} fill sizes="(max-width:768px) 85vw, 60vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <p className="font-mono text-xs text-white/60">{p.category} · {p.year}</p>
                  <h3 className="font-display text-4xl md:text-6xl mt-2">{p.title}</h3>
                  <p className="mt-3 text-white/70 max-w-md">{p.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button onClick={prev} aria-label="Previous" className="h-12 w-12 rounded-full glass hover:bg-white/10 grid place-items-center transition"><ChevronLeft className="h-5 w-5" /></button>
        <button onClick={next} aria-label="Next" className="h-12 w-12 rounded-full glass hover:bg-white/10 grid place-items-center transition"><ChevronRight className="h-5 w-5" /></button>
      </div>
    </div>
  );
}
