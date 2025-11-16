'use client'

import { Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Sidebar() {
  const fadeInX = {
    hidden: { opacity: 0, x: -24 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.aside
      className="fixed left-4 top-24 hidden md:flex flex-col items-center gap-6"
      variants={fadeInX}
      initial="show"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <span className="h-24 w-px bg-white/20"></span>
      <Link
        className="flex h-6 w-6 items-center justify-center text-xs rounded-md border border-violet-500/50 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20"
        href="https://github.com/antoniluthfi"
        aria-label="github"
        target="_blank"
      >
        <Github />
      </Link>
      <Link
        className="flex h-6 w-6 items-center justify-center text-xs rounded-md border border-violet-500/50 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20"
        href="https://www.linkedin.com/in/lintang-luthfiantoni-4747a61ab/"
        aria-label="linkedin"
        target="_blank"
      >
        <Linkedin />
      </Link>
    </motion.aside>
  );
}