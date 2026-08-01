'use client'

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { experience } from "../../../data/experience";

export default function ExperienceSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="experience" className="mt-20 scroll-mt-24">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">
          <span className="text-violet-400">#</span>{t('sections.experience')}
        </h2>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        {experience.map((exp) => {
          const bullets = t(exp.bulletsKey, { returnObjects: true, defaultValue: exp.bullets });

          return (
            <motion.article
              key={exp.slug}
              className="group relative w-full rounded-md border border-white/20 bg-zinc-900/40 p-4 overflow-hidden hover:border-violet-500/50 transition-colors"
              variants={fadeIn}
              initial="show"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="text-lg font-semibold text-white">
                  {exp.title} <span className="text-zinc-400 font-normal">@ {exp.company}</span>
                </h3>
                <span className="text-xs text-zinc-400 shrink-0">
                  {exp.startDate} — {exp.endDate}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">{exp.location}</p>

              <ul className="mt-3 flex flex-col gap-2 text-sm text-zinc-400 list-disc list-inside">
                {bullets.map((bullet, i) => (
                  <li key={`${exp.slug}-${i}`}>{bullet}</li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
