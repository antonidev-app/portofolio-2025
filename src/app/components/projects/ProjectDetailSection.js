'use client'

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Link from "next/link";

export default function ProjectDetailSection({ project }) {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const title = t(project.titleKey, { defaultValue: project.title });
  const description = t(project.descriptionKey, { defaultValue: project.description });
  const bullets = project.bulletsKey
    ? t(project.bulletsKey, { returnObjects: true, defaultValue: project.bullets })
    : project.bullets;

  return (
    <section className="scroll-mt-24">
      <Link
        href="/projects#projects"
        className="text-sm text-zinc-400 hover:text-white"
      >
        ← {t('projects.backToProjects')}
      </Link>

      <motion.article
        className="mt-6 w-full rounded-md border border-white/20 bg-zinc-900/40 overflow-hidden"
        variants={fadeIn}
        initial="show"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {project.image && (
          <div className="relative h-56 sm:h-72 w-full">
            <Image
              src={project.image}
              alt={`${title} banner`}
              fill
              sizes="100vw"
              className="object-cover opacity-80"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-tr from-violet-600/25 via-transparent to-transparent"></div>
          </div>
        )}

        <div className="p-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">
              #{project.slug}
            </span>
            {project.category && (
              <span className="inline-flex items-center text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">
                #{project.category}
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-semibold text-white">{title}</h1>
          <p className="mt-3 text-sm text-zinc-400">{description}</p>

          {bullets?.length > 0 && (
            <ul className="mt-4 flex flex-col gap-2 text-sm text-zinc-400 list-disc list-inside">
              {bullets.map((bullet, i) => (
                <li key={`${project.slug}-bullet-${i}`}>{bullet}</li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={`${project.slug}-${tech}`}
                className="inline-flex items-center rounded-md border border-violet-500/50 bg-violet-500/10 px-2 py-1 text-xs text-violet-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            {project.demo && (
              <Link
                href={project.demo}
                target="_blank"
                className="inline-flex items-center rounded-md border border-violet-500/50 bg-violet-500/10 px-3 py-1 text-violet-300 hover:bg-violet-500/20"
              >
                {t('projects.demo')}
              </Link>
            )}
            {project.playStore && (
              <Link
                href={project.playStore}
                target="_blank"
                className="inline-flex items-center rounded-md border border-violet-500/50 bg-violet-500/10 px-3 py-1 text-violet-300 hover:bg-violet-500/20"
              >
                {t('projects.playStore')}
              </Link>
            )}
            {project.appStore && (
              <Link
                href={project.appStore}
                target="_blank"
                className="inline-flex items-center rounded-md border border-violet-500/50 bg-violet-500/10 px-3 py-1 text-violet-300 hover:bg-violet-500/20"
              >
                {t('projects.appStore')}
              </Link>
            )}
            {project.repo && project.repo !== "#" && (
              <Link
                href={project.repo}
                target="_blank"
                className="inline-flex items-center rounded-md border border-white/20 px-3 py-1 text-zinc-300 hover:text-white hover:border-violet-500/50"
              >
                {t('projects.repo')}
              </Link>
            )}
          </div>
        </div>
      </motion.article>
    </section>
  );
}
