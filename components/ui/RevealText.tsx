"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function RevealText({ children, className, delay = 0, as: Tag = "span" }: { children: string; className?: string; delay?: number; as?: React.ElementType }) {
  const words = children.split(" ");
  return (
    <Tag className={cn("inline-block", className)}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
          <motion.span
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, delay: delay + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >{w}</motion.span>
        </span>
      ))}
    </Tag>
  );
}
