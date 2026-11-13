'use client'

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import ProjectImage from "./ProjectImage";
import Reveal from "../ui/Reveal";

export default function ProjectDetailSection({ project, next }) {
  const { t } = useTranslation();

  const title = t(project.titleKey, { defaultValue: project.title });
  const description = t(project.descriptionKey, { defaultValue: project.description });
  const bullets = project.bulletsKey
    ? t(project.bulletsKey, { returnObjects: true, defaultValue: project.bullets })
    : project.bullets;

  const links = [
    [project.demo, "projects.demo"],
    [project.playStore, "projects.playStore"],
    [project.appStore, "projects.appStore"],
    [project.repo && project.repo !== "#" ? project.repo : null, "projects.repo"],
  ].filter(([href]) => href);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-48 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent-strong/20 blur-[120px]" />

        <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-10 md:pt-14">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-sm text-zinc-400 transition-colors hover:border-accent/60 hover:text-white"
          >
            <ArrowLeft size={14} /> {t("projects.backToProjects")}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            {project.category && (
              <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-black">
                {t(`filters.${project.category}`, { defaultValue: project.category })}
              </span>
            )}
            <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">{description}</p>

            {links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {links.map(([href, key], i) => (
                  <Link
                    key={key}
                    href={href}
                    target="_blank"
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      i === 0
                        ? "bg-accent-strong text-white hover:bg-accent-strong/85"
                        : "border border-line text-zinc-300 hover:border-accent/60 hover:text-white"
                    }`}
                  >
                    {t(key)} <ArrowUpRight size={15} />
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <Reveal>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-line bg-surface-2">
            <ProjectImage src={project.image} alt={`${title} banner`} priority sizes="(min-width: 1152px) 1100px, 100vw" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            {bullets?.length > 0 && (
              <>
                <h2 className="text-2xl font-bold text-white">{t("projects.highlights")}</h2>
                <ul className="mt-6 space-y-4">
                  {bullets.map((bullet, i) => (
                    <li
                      key={`${project.slug}-bullet-${i}`}
                      className="flex gap-4 rounded-2xl border border-line bg-surface p-5 text-sm leading-relaxed text-zinc-300"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <Check size={14} />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Reveal>

          <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line bg-surface p-6">
              <h2 className="text-lg font-bold text-white">{t("projects.techStack")}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={`${project.slug}-${tech}`}
                    className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {next && (
        <section className="border-t border-line">
          <Link
            href={`/projects/${next.slug}`}
            className="group mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-14"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs tracking-widest text-accent">{t("projects.nextProject")}</p>
              <p className="mt-3 truncate text-2xl font-bold text-white transition-colors group-hover:text-lime sm:text-4xl">
                {t(next.titleKey, { defaultValue: next.title })}
              </p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-lime text-black transition-transform group-hover:translate-x-1">
              <ArrowRight size={22} />
            </span>
          </Link>
        </section>
      )}
    </>
  );
}
