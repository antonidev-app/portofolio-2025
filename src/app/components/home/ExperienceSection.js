'use client'

import { useTranslation } from "react-i18next";
import { GraduationCap } from "lucide-react";
import { experience } from "../../../data/experience";
import { education } from "../../../data/education";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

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
  const groups = groupByCompany(experience);

  return (
    <section id="experience" className="border-y border-line bg-surface/40 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading title={t("sections.experience")} />

        <div className="relative mt-12 ml-2 border-l border-line pl-8 sm:ml-0 sm:pl-10">
          {groups.map((group, gi) => {
            const overallStart = group.roles[group.roles.length - 1].startDate;
            const overallEnd = group.roles[0].endDate;
            const isCurrent = gi === 0 && /present/i.test(overallEnd);

            return (
              <Reveal key={group.company} className="relative pb-14 last:pb-0">
                <span
                  className={`absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-background sm:-left-[49px] ${
                    isCurrent ? "bg-lime" : "bg-accent-strong"
                  }`}
                />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-xl font-bold text-white">{group.company}</h3>
                  <span className="font-mono text-xs text-accent">
                    {overallStart} — {overallEnd}
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-500">{group.location}</p>

                <div className="mt-6 grid gap-5 lg:grid-cols-2">
                  {group.roles.map((exp) => {
                    const bullets = t(exp.bulletsKey, { returnObjects: true, defaultValue: exp.bullets });
                    return (
                      <div
                        key={exp.slug}
                        className="rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent/40"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-semibold text-white">{exp.title}</h4>
                          <span className="text-xs text-zinc-500">
                            {exp.startDate} — {exp.endDate}
                          </span>
                        </div>
                        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-400">
                          {bullets.map((b, i) => (
                            <li key={`${exp.slug}-${i}`} className="flex gap-3">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16">
          <h3 className="text-2xl font-bold text-white">{t("education.title")}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {education.map((e) => (
              <div
                key={e.slug}
                className="flex items-start gap-4 rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent/40"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <h4 className="font-semibold text-white">{t(e.degreeKey, { defaultValue: e.degree })}</h4>
                  <p className="mt-1 text-sm text-zinc-400">{e.school}</p>
                  <p className="mt-2 font-mono text-xs text-accent">
                    {e.startYear} — {e.endYear}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
