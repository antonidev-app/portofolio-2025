'use client'

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Link from "next/link";

export default function Footer() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.footer
      className="mx-auto max-w-6xl px-8 py-8 mt-12 border-t border-white/20"
      variants={fadeIn}
      initial="show"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} <span className="text-white font-semibold">AntoniDev</span>
        </p>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/#home" className="text-zinc-400 hover:text-white">
            <span className="text-violet-400 hover:text-violet-500">#</span>{t('nav.home')}
          </Link>
          <Link href="/projects#projects" className="text-zinc-400 hover:text-white">
            <span className="text-violet-400 hover:text-violet-500">#</span>{t('nav.projects')}
          </Link>
          <Link href="/skills#skills" className="text-zinc-400 hover:text-white">
            <span className="text-violet-400 hover:text-violet-500">#</span>{t('nav.skills')}
          </Link>
          <Link href="/#experience" className="text-zinc-400 hover:text-white">
            <span className="text-violet-400 hover:text-violet-500">#</span>{t('nav.experience')}
          </Link>
          <Link href="/#contacts" className="text-zinc-400 hover:text-white">
            <span className="text-violet-400 hover:text-violet-500">#</span>{t('nav.contacts')}
          </Link>
        </nav>
      </div>
    </motion.footer>
  );
}