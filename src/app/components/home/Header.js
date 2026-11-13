'use client'

import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";

const links = [
  { href: "/#home", key: "home" },
  { href: "/#about", key: "skills" },
  { href: "/#experience", key: "experience" },
  { href: "/#projects", key: "projects" },
  { href: "/#ask-me", key: "askMe" },
  { href: "/#contacts", key: "contacts" },
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const lang = (i18n.resolvedLanguage || i18n.language || "id").slice(0, 2);
  const toggleLang = () => i18n.changeLanguage(lang === "id" ? "en" : "id");

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-lime"
        style={{ scaleX: progress }}
      />
      <header className="sticky top-0 z-50 border-b border-line bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" aria-label="Home" onClick={() => setOpen(false)}>
            <span className="text-base font-extrabold tracking-tight text-white sm:text-lg">Lintang Luthfiantoni<span className="text-lime">.</span></span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.key}
                href={l.href}
                className="rounded-full px-3.5 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                {t(`nav.${l.key}`)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="toggle language"
              className="inline-flex h-9 items-center rounded-full border border-line px-3.5 font-mono text-xs text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
            >
              {lang.toUpperCase()}
            </button>
            <Link
              href="/#contacts"
              className="hidden h-9 items-center gap-1 rounded-full bg-lime px-4 text-sm font-semibold text-black transition-transform hover:scale-105 sm:inline-flex"
            >
              {t("cta.button")} <ArrowUpRight size={14} />
            </Link>
            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-zinc-300 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.nav
              className="absolute inset-x-4 top-20 rounded-3xl border border-line bg-surface p-4"
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
            >
              {links.map((l) => (
                <Link
                  key={l.key}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-lg font-medium text-zinc-200 hover:bg-white/5"
                >
                  {t(`nav.${l.key}`)}
                </Link>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
