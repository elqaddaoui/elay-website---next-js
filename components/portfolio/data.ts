export type Project = {
  id: string;
  title: string;
  client: string;
  category: "Web Design" | "Web Development" | "Social Media" | "Motion Design" | "Branding" | "Interior Design";
  year: number;
  image: string;
  color: string;
  tags: string[];
  description: string;
};

export const projects: Project[] = [
  { id: "p01", title: "Aurora Capital", client: "Aurora", category: "Web Design", year: 2025, color: "#5B6CFF",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80&auto=format&fit=crop",
    tags: ["Fintech", "Editorial", "Dark UI"], description: "A cinematic site for a next-gen private equity firm." },
  { id: "p02", title: "Noir Atelier", client: "Noir", category: "Branding", year: 2025, color: "#FF3D8B",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b8?w=1600&q=80&auto=format&fit=crop",
    tags: ["Identity", "Fashion", "Print"], description: "Brand world for a Parisian couture atelier." },
  { id: "p03", title: "Helix Labs", client: "Helix", category: "Web Development", year: 2024, color: "#3DD68C",
    image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=1600&q=80&auto=format&fit=crop",
    tags: ["SaaS", "Next.js", "Edge"], description: "Edge-rendered platform for genomics research." },
  { id: "p04", title: "Solstice Reel", client: "Solstice", category: "Motion Design", year: 2025, color: "#FF8A3D",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1600&q=80&auto=format&fit=crop",
    tags: ["3D", "Title Sequence"], description: "Launch film for a luxury watch release." },
  { id: "p05", title: "Maison Verte", client: "Maison", category: "Interior Design", year: 2024, color: "#3DD6E5",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80&auto=format&fit=crop",
    tags: ["Hospitality", "Casablanca"], description: "Boutique hotel lobby and lounge." },
  { id: "p06", title: "Vault Studio", client: "Vault", category: "Social Media", year: 2025, color: "#A855F7",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1600&q=80&auto=format&fit=crop",
    tags: ["Content", "Reels"], description: "Always-on content for a creator-economy app." },
  { id: "p07", title: "Orbit Health", client: "Orbit", category: "Web Design", year: 2024, color: "#FFD23D",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80&auto=format&fit=crop",
    tags: ["Health", "Brand Site"], description: "Patient-first health platform site." },
  { id: "p08", title: "Kintsugi Co.", client: "Kintsugi", category: "Branding", year: 2025, color: "#FF3D8B",
    image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?w=1600&q=80&auto=format&fit=crop",
    tags: ["Identity", "Packaging"], description: "Identity for an artisanal ceramics brand." },
  { id: "p09", title: "Pulse Network", client: "Pulse", category: "Web Development", year: 2025, color: "#5B6CFF",
    image: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=1600&q=80&auto=format&fit=crop",
    tags: ["Realtime", "Dashboard"], description: "Realtime ops dashboard for logistics." },
  { id: "p10", title: "Lumière", client: "Lumière", category: "Motion Design", year: 2024, color: "#FFD23D",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1600&q=80&auto=format&fit=crop",
    tags: ["Kinetic", "Type"], description: "Kinetic identity system in motion." },
  { id: "p11", title: "Atlas Coworking", client: "Atlas", category: "Interior Design", year: 2025, color: "#3DD68C",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80&auto=format&fit=crop",
    tags: ["Workspace", "Rabat"], description: "Coworking flagship in Rabat." },
  { id: "p12", title: "Echo Beats", client: "Echo", category: "Social Media", year: 2024, color: "#A855F7",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=80&auto=format&fit=crop",
    tags: ["Music", "Campaign"], description: "Launch campaign for a streaming startup." },
];

export const categories = ["All", "Web Design", "Web Development", "Social Media", "Motion Design", "Branding", "Interior Design"] as const;
