'use client'

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { projects } from "../../../data/projects";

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

export default function ProjectsSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="projects" className="mt-20">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">
          <span className="text-violet-400">#</span>{t('sections.projects')}
        </h2>
        <a href="/projects" className="text-zinc-400 hover:text-white text-sm">{t('sections.viewAll')}</a>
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
                {p.tech.map((tech) => (
                  <span
                    key={`${p.slug}-${tech}`}
                    className="inline-flex items-center border border-violet-500 px-2 py-1 text-xs text-violet-400"
                  >
                    {tech}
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
  );
}