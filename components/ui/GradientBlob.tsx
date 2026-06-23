"use client";
import { motion } from "framer-motion";

export default function GradientBlob({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
    />
  );
}
