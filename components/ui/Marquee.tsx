export default function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((it, i) => (
          <span key={i} className="mx-12 font-display italic text-5xl md:text-7xl text-white/10 hover:text-gradient transition-colors duration-700">
            {it} <span className="text-elay-yellow/40 mx-6">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
