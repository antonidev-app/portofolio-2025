'use client'

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ProjectImage from "./ProjectImage";

export default function ProjectCard({ project: p }) {
  const { t } = useTranslation();
  const links = [
    [p.demo, "projects.demo"],
    [p.playStore, "projects.playStore"],
    [p.appStore, "projects.appStore"],
    [p.repo && p.repo !== "#" ? p.repo : null, "projects.repo"],
  ].filter(([href]) => href);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-accent/50"
    >
      <Link href={`/projects/${p.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-surface-2">
        <ProjectImage src={p.image} alt={`${p.title} banner`} imgClassName="transition-transform duration-500 group-hover:scale-105" />
        {p.category && (
          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
            {t(`filters.${p.category}`, { defaultValue: p.category })}
          </span>
        )}
        {p.caseStudy && (
          <span className="absolute right-3 top-3 rounded-full bg-lime px-3 py-1 text-[11px] font-semibold text-black">
            {t("caseStudy.badge")}
          </span>
        )}
        <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-lime text-black opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-white">{t(p.titleKey, { defaultValue: p.title })}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">
          {t(p.descriptionKey, { defaultValue: p.description })}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.slice(0, 5).map((tech) => (
            <span key={`${p.slug}-${tech}`} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300">
              {tech}
            </span>
          ))}
          {p.tech.length > 5 && (
            <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-zinc-500">+{p.tech.length - 5}</span>
          )}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Link
            href={`/projects/${p.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent-strong px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-strong/80"
          >
            {t("projects.details")} <ArrowUpRight size={13} />
          </Link>
          {links.map(([href, key]) => (
            <Link
              key={key}
              href={href}
              target="_blank"
              className="rounded-full border border-line px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
            >
              {t(key)}
            </Link>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
