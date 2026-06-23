import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2", className)} aria-label="Elay Digital">
      <svg viewBox="0 0 140 56" className="h-9 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF3D8B" />
            <stop offset="25%" stopColor="#FF8A3D" />
            <stop offset="45%" stopColor="#FFD23D" />
            <stop offset="65%" stopColor="#3DD68C" />
            <stop offset="82%" stopColor="#3DD6E5" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>
        <circle cx="18" cy="14" r="6" fill="#FF3D8B" />
        <circle cx="30" cy="12" r="4" fill="#FF8A3D" />
        <circle cx="38" cy="18" r="3" fill="#FFD23D" />
        <text x="6" y="44" fontFamily="Instrument Serif, serif" fontSize="34" fontStyle="italic" fill="url(#lg)">elay</text>
        <circle cx="92" cy="44" r="3" fill="#3DD6E5" />
        <circle cx="100" cy="48" r="2" fill="#A855F7" />
      </svg>
    </div>
  );
}
