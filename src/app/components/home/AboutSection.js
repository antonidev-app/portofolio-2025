'use client'

import { useTranslation } from "react-i18next";
import { Quote } from "lucide-react";
import Link from "next/link";
import Reveal from "../ui/Reveal";
import CountUp from "../ui/CountUp";
import SectionHeading from "../ui/SectionHeading";
import SkillsGrid from "../skills/SkillsGrid";
import { projects } from "../../../data/projects";
import { personalProjects } from "../../../data/personal-projects";

// Career start = earliest role in the experience data (Jul 2020).
const CAREER_START_YEAR = 2020;

export default function AboutSection() {
  const { t } = useTranslation();
  const focus = t("about.focus", { returnObjects: true });
  const years = Math.max(1, new Date().getFullYear() - CAREER_START_YEAR);

  const stats = [
    { to: years, suffix: "+", label: t("stats.years") },
    { to: projects.length + personalProjects.length, suffix: "", label: t("stats.projects") },
    { to: 25, suffix: "%", label: t("stats.performance") },
    { to: 40, suffix: "%", label: t("stats.reports") },
  ];

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <SectionHeading title={t("about.title")}>{t("about.subtitle")}</SectionHeading>

      <div className="mt-10 grid gap-5 lg:grid-cols-5">
        <Reveal className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-7 lg:col-span-3">
          <p className="text-lg leading-relaxed text-zinc-300">{t("about.summary")}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {Array.isArray(focus) &&
              focus.map((f) => (
                <span key={f} className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                  {f}
                </span>
              ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl bg-lime p-7 text-black lg:col-span-2">
          <Quote size={72} className="absolute -right-3 -top-3 opacity-15" />
          <p className="relative text-xl font-semibold leading-snug">&ldquo;{t("quote.text")}&rdquo;</p>
          <p className="relative mt-4 text-sm font-medium opacity-70">&mdash; {t("quote.author")}</p>
        </Reveal>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="rounded-3xl border border-line bg-surface p-6">
            <p className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              <CountUp to={s.to} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm text-zinc-400">{s.label}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 flex items-end justify-between gap-4">
        <h3 className="text-xl font-bold text-white">{t("about.stack")}</h3>
        <Link href="/skills" className="text-sm text-zinc-400 hover:text-white">
          {t("sections.viewAll")} →
        </Link>
      </div>

      <div className="mt-6">
        <SkillsGrid />
      </div>
    </section>
  );
}
