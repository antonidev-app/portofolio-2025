'use client'

import { Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function Sidebar() {
  const fadeInX = {
    hidden: { opacity: 0, x: -24 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.aside
      className="fixed left-4 top-24 hidden md:flex flex-col items-center gap-6"
      variants={fadeInX}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <span className="h-24 w-px bg-zinc-700"></span>
      <a className="flex h-6 w-6 items-center justify-center text-xs" href="https://github.com/antoniluthfi" aria-label="github"><Github /></a>
      <a className="flex h-6 w-6 items-center justify-center text-xs" href="https://www.linkedin.com/in/lintang-luthfiantoni-4747a61ab/" aria-label="linkedin"><Linkedin /></a>
    </motion.aside>
  );
}