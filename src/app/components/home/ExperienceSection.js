'use client'

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { experience } from "../../../data/experience";

function groupByCompany(list) {
  const groups = [];
  const index = new Map();
  for (const exp of list) {
    if (!index.has(exp.company)) {
      const group = { company: exp.company, location: exp.location, roles: [] };
      index.set(exp.company, group);
      groups.push(group);
    }
    index.get(exp.company).roles.push(exp);
  }
  return groups;
}

export default function ExperienceSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const groups = groupByCompany(experience);

  return (
    <section id="experience" className="mt-20 scroll-mt-24">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">
          <span className="text-violet-400">#</span>{t('sections.experience')}
        </h2>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        {groups.map((group) => {
          const isGrouped = group.roles.length > 1;
          const overallStart = group.roles[group.roles.length - 1].startDate;
          const overallEnd = group.roles[0].endDate;

          return (
            <motion.article
              key={group.company}
              className="group relative w-full rounded-md border border-white/20 bg-zinc-900/40 p-4 overflow-hidden hover:border-violet-500/50 transition-colors"
              variants={fadeIn}
              initial="show"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="text-lg font-semibold text-white">
                  {isGrouped ? (
                    group.company
                  ) : (
                    <>
                      {group.roles[0].title} <span className="text-zinc-400 font-normal">@ {group.company}</span>
                    </>
                  )}
                </h3>
                <span className="text-xs text-zinc-400 shrink-0">
                  {overallStart} — {overallEnd}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">{group.location}</p>

              {isGrouped ? (
                <div className="mt-4 flex flex-col gap-4 border-l border-white/20 pl-4">
                  {group.roles.map((exp) => {
                    const bullets = t(exp.bulletsKey, { returnObjects: true, defaultValue: exp.bullets });
                    return (
                      <div key={exp.slug} className="relative">
                        <span className="absolute -left-5 top-1.5 h-2 w-2 rounded-full border-2 border-violet-400 bg-[#1f1f29]" />
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <h4 className="text-sm font-semibold text-zinc-200">{exp.title}</h4>
                          <span className="text-xs text-zinc-500 shrink-0">
                            {exp.startDate} — {exp.endDate}
                          </span>
                        </div>
                        <ul className="mt-2 flex flex-col gap-2 text-sm text-zinc-400 list-disc list-inside">
                          {bullets.map((bullet, i) => (
                            <li key={`${exp.slug}-${i}`}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <ul className="mt-3 flex flex-col gap-2 text-sm text-zinc-400 list-disc list-inside">
                  {t(group.roles[0].bulletsKey, { returnObjects: true, defaultValue: group.roles[0].bullets }).map(
                    (bullet, i) => (
                      <li key={`${group.roles[0].slug}-${i}`}>{bullet}</li>
                    )
                  )}
                </ul>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
