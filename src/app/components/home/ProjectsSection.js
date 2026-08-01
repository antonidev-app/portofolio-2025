'use client'

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { projects } from "../../../data/projects";
import Link from "next/link";

export default function ProjectsSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="mt-20 scroll-mt-24">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">
          <span className="text-violet-400">#</span>{t('sections.projects')}
        </h2>
        <Link
          href="/projects"
          className="text-zinc-400 hover:text-white text-sm"
        >
          {t('sections.viewAll')}
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {featuredProjects.map((p) => (
          <motion.article key={p.slug ?? p.title} className="group relative w-full rounded-md border border-white/20 bg-zinc-900/40 p-0 overflow-hidden hover:border-violet-500/50 transition-colors" variants={fadeIn} initial="show" whileInView="show" viewport={{ once: true, amount: 0.2 }} whileHover={{ y: -4 }}>
            <div className="relative w-full h-1">
              <div className="absolute inset-0 bg-linear-to-r from-violet-600/25 via-transparent to-transparent"></div>
            </div>

            <div className="relative h-36 w-full">
              <Image
                src={p.image}
                alt={`${p.title} banner`}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover opacity-80 transition-transform duration-300 group-hover:scale-[1.03]"
                priority={false}
              />
              <div className="absolute inset-0 bg-linear-to-tr from-violet-600/25 via-transparent to-transparent"></div>
              <span className="absolute bottom-2 left-2 inline-flex items-center text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">
                #{p.category}
              </span>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">#{p.slug}</span>
                <div className="h-2 w-2 rounded-full bg-violet-500/80 group-hover:bg-violet-400 transition-colors"></div>
              </div>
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
                    className="inline-flex items-center rounded-md border border-violet-500/50 bg-violet-500/10 px-2 py-1 text-xs text-violet-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex gap-4 text-sm">
                <Link
                  href={`/projects/${p.slug}`}
                  className="text-violet-300 hover:text-violet-200"
                >
                  {t('projects.details')} →
                </Link>
                {p.demo && (
                  <Link
                    href={p.demo}
                    target="_blank"
                    className="text-zinc-400 hover:text-white"
                  >
                    {t('projects.demo')}
                  </Link>
                )}
                {p.playStore && (
                  <Link
                    href={p.playStore}
                    target="_blank"
                    className="text-zinc-400 hover:text-white"
                  >
                    {t('projects.playStore')}
                  </Link>
                )}
                {p.appStore && (
                  <Link
                    href={p.appStore}
                    target="_blank"
                    className="text-zinc-400 hover:text-white"
                  >
                    {t('projects.appStore')}
                  </Link>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}