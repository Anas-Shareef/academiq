"use client";
import { motion } from "motion/react";
import clsx from "clsx";
export default function Card({ className, children, ...p }: { className?: string; children: React.ReactNode } & React.ComponentProps<typeof motion.div>) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={clsx("rounded-card border border-line bg-white p-5 shadow-[0_1px_0_rgba(17,17,17,.04)] hover:shadow-[0_14px_36px_-18px_rgba(8,21,43,.25)] transition-shadow duration-card", className)} {...p}>
      {children}
    </motion.div>
  );
}
