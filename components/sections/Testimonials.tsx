"use client";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Quote } from "lucide-react";
import RevealText from "@/components/ui/RevealText";

const items = [
  { quote: "Elay rebuilt our brand and site in 10 weeks. We tripled inbound demos the following quarter.", name: "Sara Bennani", role: "CMO, Aurora Capital", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" },
  { quote: "They operate like a senior in-house team — strategy, design, motion, code. The output is film-grade.", name: "Yassine Idrissi", role: "Founder, Helix Labs", avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&q=80" },
  { quote: "The motion system Elay built became our most-shared marketing asset. Investors noticed immediately.", name: "Léa Dubois", role: "Head of Brand, Solstice", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80" },
  { quote: "From the workshop on day one to launch day, Elay felt like an extension of our leadership team.", name: "Omar El Fassi", role: "CEO, Pulse Network", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
  { quote: "Our store traffic doubled the week after the new interior reveal. The brand finally has a body.", name: "Hana Kobayashi", role: "Director, Maison Verte", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80" },
];

export default function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" }, [Autoplay({ delay: 4200, stopOnInteraction: false })]);
  return (
    <section className="relative py-32 noise overflow-hidden">
      <div className="container">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <h2 className="font-display text-6xl md:text-8xl leading-[0.9]">
            <RevealText>Words from</RevealText>
            <span className="block italic text-gradient"><RevealText delay={0.15}>our partners.</RevealText></span>
          </h2>
          <p className="text-white/60 max-w-sm">Six years of repeat engagements — measured in retention, not testimonials.</p>
        </div>
      </div>

      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex gap-6 pl-6 md:pl-[max(1.5rem,calc((100vw-1440px)/2+1.5rem))]">
          {items.map((t, i) => (
            <figure key={i} className="flex-[0_0_85%] md:flex-[0_0_42%] glass-strong rounded-3xl p-8 md:p-10 relative overflow-hidden">
              <Quote className="h-8 w-8 text-elay-yellow mb-6" />
              <blockquote className="font-display text-2xl md:text-3xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-white/20" />
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-xs text-white/50">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
