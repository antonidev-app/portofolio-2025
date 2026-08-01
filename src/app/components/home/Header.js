'use client'

import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";

export default function Header() {
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuOffset, setMenuOffset] = useState(0);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const headerRef = useRef(null);

  useEffect(() => {
    setMenuOffset(headerRef.current?.offsetHeight ?? 0);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const { t, i18n } = useTranslation();

  const toggleLang = () => {
    const current = i18n.resolvedLanguage || i18n.language || 'id';
    i18n.changeLanguage(current.startsWith('id') ? 'en' : 'id');
  };

  const handleLanguageChange = (lng) => {
    i18n.changeLanguage(lng);
    setIsLangDropdownOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.header
        ref={headerRef}
        className="sticky top-0 z-50 mx-auto max-w-6xl px-8 py-6 flex items-center justify-between bg-[#1f1f29] border-b border-white/20"
        variants={fadeIn}
        initial="show"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Link href="/" className="flex items-center gap-2 text-base font-semibold text-white" onClick={() => setIsMenuOpen(false)}>
          &lt;AntoniDev /&gt;
        </Link>

        <button
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded border border-white/20 text-zinc-300 hover:text-white hover:border-violet-500/50"
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          onClick={() => setIsMenuOpen((v) => !v)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className="hidden md:flex items-center gap-8 text-base">
          <Link href="/#home" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>home</Link>
          <Link href="/skills#skills" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>skills</Link>
          <Link href="/#experience" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>experience</Link>
          <Link href="/projects#projects" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>projects</Link>
          <Link href="/#ask-me" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>ask-me</Link>
          <Link href="/#contacts" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>contacts</Link>
          <button
            type="button"
            className="text-zinc-400 hover:text-white"
            aria-label="toggle language"
            onClick={toggleLang}
          >
            {(i18n.resolvedLanguage || i18n.language || 'id').slice(0, 2).toUpperCase()} ▾
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.nav
              className="absolute left-0 right-0 bg-[#1f1f29] border-b border-white/20 px-8 py-4"
              style={{ top: menuOffset }}
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="flex flex-col gap-4 text-base">
                <Link href="/#home" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>home
                </Link>
                <Link href="/skills#skills" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>skills
                </Link>
                <Link href="/#experience" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>experience
                </Link>
                <Link href="/projects#projects" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>projects
                </Link>
                <Link href="/#ask-me" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>ask-me
                </Link>
                <Link href="/#contacts" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>contacts
                </Link>

                <div className="relative">
                  <button
                    type="button"
                    className="text-zinc-400 hover:text-white inline-flex items-center"
                    onClick={() => setIsLangDropdownOpen((v) => !v)}
                    aria-expanded={isLangDropdownOpen}
                    aria-haspopup="listbox"
                  >
                    {(i18n.resolvedLanguage || i18n.language || 'id').slice(0, 2).toUpperCase()} ▾
                  </button>

                  {isLangDropdownOpen && (
                    <div
                      role="listbox"
                      className="absolute mt-2 w-40 rounded border border-white/20 bg-[#1f1f29] shadow-lg"
                    >
                      <button
                        role="option"
                        className="w-full text-left px-3 py-2 text-zinc-300 hover:bg-zinc-800"
                        onClick={() => handleLanguageChange('id')}
                      >
                        Indonesia
                      </button>
                      <button
                        role="option"
                        className="w-full text-left px-3 py-2 text-zinc-300 hover:bg-zinc-800"
                        onClick={() => handleLanguageChange('en')}
                      >
                        English
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}