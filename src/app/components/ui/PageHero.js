'use client'

import { motion } from "framer-motion";

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
});

export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent-strong/20 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-16 md:pt-20">
        {eyebrow && (
          <motion.p {...rise()} className="font-mono text-xs tracking-widest text-accent">
            {eyebrow}
          </motion.p>
        )}
        <motion.h1 {...rise(0.06)} className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
          {title}
        </motion.h1>
        {description && (
          <motion.p {...rise(0.12)} className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {description}
          </motion.p>
        )}
        {children && <motion.div {...rise(0.18)}>{children}</motion.div>}
      </div>
    </section>
  );
}
