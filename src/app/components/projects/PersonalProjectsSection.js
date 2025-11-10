'use client'

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { personalProjects } from "../../../data/personal-projects";

export default function PersonalProjectsSection() {
    const { t } = useTranslation();
    const fadeIn = {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section id="personal-projects" className="mt-20">
            <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-white">
                    <span className="text-violet-400">#</span>{t('sections.personalProjects')}
                </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {personalProjects.map((p) => (
                    <motion.article
                        key={p.slug ?? p.title}
                        className="group w-full border border-white p-4 overflow-hidden"
                        variants={fadeIn}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        whileHover={{ y: -4 }}
                    >
                        <div className="flex items-start justify-between">
                            <h3 className="text-lg font-semibold text-white">
                                {t(p.titleKey, { defaultValue: p.title })}
                            </h3>
                            <span className="text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">
                                #{p.slug}
                            </span>
                        </div>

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
                                <a href={p.repo} className="text-zinc-400 hover:text-white">{t('projects.repo', { defaultValue: 'Repo' })}</a>
                            )}
                            {p.demo && (
                                <a href={p.demo} className="text-zinc-400 hover:text-white">{t('projects.demo', { defaultValue: 'Demo' })}</a>
                            )}
                        </div>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}