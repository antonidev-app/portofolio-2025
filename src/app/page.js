'use client'

import { Github, Linkedin, Menu, X } from "lucide-react";
import Image from "next/image";
import { projects } from "../data/projects";
import { skills } from "../data/skills";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

import { useTranslation } from "react-i18next";
import "./i18n";

export default function Home() {
  // helper image selectors for skills and projects
  function skillImage(slug) {
    switch (slug) {
      case "languages":
        return "/file.svg";
      case "frameworks":
        return "/next.svg";
      case "database":
        return "/globe.svg";
      case "tools":
        return "/vercel.svg";
      case "os":
        return "/window.svg";
      case "others":
        return "/file.svg";
      case "frontend":
        return "/next.svg";
      case "mobile":
        return "/globe.svg";
      case "tooling":
        return "/vercel.svg";
      default:
        return "/window.svg";
    }
  }

  function projectImage(slug) {
    switch (slug) {
      case "jod":
        return "/globe.svg";
      case "getride-car":
        return "/window.svg";
      case "getride-driver":
        return "/file.svg";
      case "aroma-medan":
        return "/next.svg";
      case "sis":
        return "/vercel.svg";
      case "movie-app":
        return "/globe.svg";
      case "ecommerce-ui":
        return "/window.svg";
      case "task-manager":
        return "/file.svg";
      case "portfolio":
        return "/next.svg";
      default:
        return "/file.svg";
    }
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };
  const fadeInX = {
    hidden: { opacity: 0, x: -24 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };
  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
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
    <div className="min-h-screen bg-[#1f1f29] text-zinc-200 antialiased">
      <motion.header
        ref={headerRef}
        className="sticky top-0 z-50 mx-auto max-w-6xl px-8 py-6 flex items-center justify-between bg-[#1f1f29] border-b border-zinc-800/60"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <a href="#home" className="flex items-center gap-2 text-base font-semibold text-white" onClick={() => setIsMenuOpen(false)}>
          &lt;AntoniDev /&gt;
        </a>

        <button
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500"
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          onClick={() => setIsMenuOpen((v) => !v)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className="hidden md:flex items-center gap-8 text-base">
          <a href="#home" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>home</a>
          <a href="#skills" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>skills</a>
          <a href="#projects" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>projects</a>
          <a href="#contacts" className="text-zinc-400 hover:text-white"><span className="text-violet-400 hover:text-violet-500">#</span>contacts</a>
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
              className="absolute left-0 right-0 bg-[#1f1f29] border-b border-zinc-800/60 px-8 py-4"
              style={{ top: menuOffset }}
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="flex flex-col gap-4 text-base">
                <a href="#home" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>home
                </a>
                <a href="#skills" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>skills
                </a>
                <a href="#projects" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>projects
                </a>
                <a href="#contacts" className="text-zinc-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-violet-400 hover:text-violet-500">#</span>contacts
                </a>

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
                      className="absolute mt-2 w-40 rounded border border-zinc-700 bg-[#1f1f29] shadow-lg"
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

      <main className="mx-auto max-w-6xl px-8 pt-8 pb-24">
        <motion.section
          id="home"
          className="grid grid-cols-1 md:grid-cols-2 items-center gap-4 scroll-mt-24"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="flex flex-col gap-6" variants={fadeIn}>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold leading-tight">
              Lintang Luthfiantoni — <span className="text-violet-400">Mobile</span> Developer | <span className="text-violet-400">React</span> Developer | <span className="text-violet-400">Front-end</span> Engineer
            </h1>

            <p className="w-full text-sm sm:text-base text-zinc-400">
              {t('hero.desc')}
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#contacts"
                className="inline-flex items-center border border-violet-500 px-4 py-2 text-sm font-medium hover:bg-zinc-800"
              >
                {t('hero.cta')}
              </a>
            </div>
          </motion.div>

          <div className="relative">
            <div className="relative mx-auto w-full max-w-sm">
              <Image
                src="/images/hero.png"
                alt="Hero"
                width={469}
                height={386}
                className="w-full rounded-lg object-cover grayscale"
                priority
              />
              {/* Accent squares */}
              <div className="absolute -left-12 top-12 h-24 w-24 border-2 border-violet-500"></div>
              <div className="absolute left-8 top-32 h-24 w-24 border border-violet-500"></div>
              {/* Dots overlay */}
              <div className="absolute -right-10 top-28 grid grid-cols-6 gap-1 p-2">
                {Array.from({ length: 24 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-1.5 rounded-sm bg-zinc-300/70"></span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Quote */}
        <motion.section
          className="mt-20 flex justify-center"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="flex w-fit flex-col">
            <div className="relative w-fit border border-white p-8 z-20">
              <p className="text-center md:text-left text-2xl leading-relaxed">
                {`“${t('quote.text')}”`}
              </p>
            </div>

            <div className="relative w-fit border border-white p-4 self-end">
              <span className="text-zinc-400 text-sm">– {t('quote.author')}</span>
            </div>
          </div>
        </motion.section>

        <section id="skills" className="mt-20">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">
              <span className="text-violet-400">#</span>{t('sections.skills')}
            </h2>
            <a href="#" className="text-zinc-400 hover:text-white text-sm">{t('sections.viewAll')}</a>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((s) => (
              <motion.article
                key={s.slug ?? s.title}
                className="group relative w-full border border-white p-0 overflow-hidden"
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
              >
                <div className="relative h-28 w-full">
                  <Image
                    src={skillImage(s.slug)}
                    alt={`${s.title} banner`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover opacity-80 transition-transform duration-300 group-hover:scale-[1.03]"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-violet-600/25 via-transparent to-transparent"></div>
                  <span className="absolute bottom-2 left-2 text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">
                    #{s.slug}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-semibold text-white">
                    {t(s.titleKey, { defaultValue: s.title })}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">
                    {t(s.descriptionKey, { defaultValue: s.description })}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={`${s.slug}-${item}`}
                        className="inline-flex items-center border border-violet-500 px-2 py-1 text-xs text-violet-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-20">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">
              <span className="text-violet-400">#</span>{t('sections.projects')}
            </h2>
            <a href="#" className="text-zinc-400 hover:text-white text-sm">{t('sections.viewAll')}</a>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <motion.article key={p.slug ?? p.title} className="group relative w-full border border-white p-0 overflow-hidden" variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} whileHover={{ y: -4 }}>
                <div className="relative h-36 w-full">
                  <Image
                    src={projectImage(p.slug)}
                    alt={`${p.title} banner`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover opacity-80 transition-transform duration-300 group-hover:scale-[1.03]"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-linear-to-tr from-violet-600/25 via-transparent to-transparent"></div>
                  <span className="absolute bottom-2 left-2 text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">
                    #{p.slug}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-semibold text-white">
                    {t(p.titleKey, { defaultValue: p.title })}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">
                    {t(p.descriptionKey, { defaultValue: p.description })}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={`${p.slug}-${t}`}
                        className="inline-flex items-center border border-violet-500 px-2 py-1 text-xs text-violet-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-4 text-sm">
                    {p.repo && (
                      <a href={p.repo} className="text-zinc-400 hover:text-white">{t('projects.repo')}</a>
                    )}
                    {p.demo && (
                      <a href={p.demo} className="text-zinc-400 hover:text-white">{t('projects.demo')}</a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Contacts */}
        <section id="contacts" className="mt-20">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">
              <span className="text-violet-400">#</span>{t('sections.contacts')}
            </h2>
            <a href="mailto:luthfiantoni027@gmail.com" className="text-zinc-400 hover:text-white text-sm">{t('contacts.sayHello')}</a>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.article className="relative w-full border border-white p-4" variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
              <h3 className="text-lg font-semibold text-white">{t('contacts.email.title')}</h3>
              <p className="mt-2 text-sm text-zinc-400">
                {t('contacts.email.desc')}
              </p>
              <div className="mt-3">
                <a href="mailto:luthfiantoni027@gmail.com" className="inline-flex items-center border border-violet-500 px-3 py-1 text-sm text-violet-400 hover:bg-zinc-800">
                  {t('contacts.email.send')}
                </a>
              </div>
            </motion.article>

            <motion.article className="relative w-full border border-white p-4" variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
              <h3 className="text-lg font-semibold text-white">{t('contacts.socials.title')}</h3>
              <p className="mt-2 text-sm text-zinc-400">
                {t('contacts.socials.desc')}
              </p>
              <div className="mt-3 flex items-center gap-4">
                <a
                  href="https://github.com/antoniluthfi"
                  aria-label="github"
                  className="flex h-8 w-8 items-center justify-center text-xs border border-violet-500 text-violet-400 hover:bg-zinc-800"
                >
                  <Github />
                </a>
                <a
                  href="https://www.linkedin.com/in/lintang-luthfiantoni-4747a61ab/"
                  aria-label="linkedin"
                  className="flex h-8 w-8 items-center justify-center text-xs border border-violet-500 text-violet-400 hover:bg-zinc-800"
                >
                  <Linkedin />
                </a>
              </div>
            </motion.article>
          </div>
        </section>
      </main>

      <motion.footer
        className="mx-auto max-w-6xl px-8 py-8 mt-12 border-t border-white"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="flex items-center justify-between">
          <p className="text-sm text-zinc-400">
            © {new Date().getFullYear()} <span className="text-white font-semibold">AntoniDev</span>
          </p>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#home" className="text-zinc-400 hover:text-white">
              <span className="text-violet-400 hover:text-violet-500">#</span>{t('nav.home')}
            </a>
            <a href="#projects" className="text-zinc-400 hover:text-white">
              <span className="text-violet-400 hover:text-violet-500">#</span>{t('nav.projects')}
            </a>
            <a href="#skills" className="text-zinc-400 hover:text-white">
              <span className="text-violet-400 hover:text-violet-500">#</span>{t('nav.skills')}
            </a>
            <a href="#contacts" className="text-zinc-400 hover:text-white">
              <span className="text-violet-400 hover:text-violet-500">#</span>{t('nav.contacts')}
            </a>
          </nav>
        </div>
      </motion.footer>
    </div>
  );
}
