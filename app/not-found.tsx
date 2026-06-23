import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center text-center px-6">
      <div>
        <p className="font-mono text-elay-cyan text-xs tracking-[0.3em]">ERROR · 404</p>
        <h1 className="font-display text-7xl md:text-9xl text-gradient mt-4">Lost in space</h1>
        <p className="text-white/60 mt-4">This page drifted out of orbit.</p>
        <Link href="/" className="inline-block mt-8 px-6 py-3 rounded-full glass hover:bg-white/10 transition">Return home →</Link>
      </div>
    </div>
  );
}
