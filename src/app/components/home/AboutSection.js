'use client'

import { useTranslation } from "react-i18next";
import { Quote } from "lucide-react";
import Link from "next/link";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SkillsGrid from "../skills/SkillsGrid";

export default function AboutSection() {
  const { t } = useTranslation();

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <SectionHeading index="01 / ABOUT" title={t("about.title")}>
        {t("about.subtitle")}
      </SectionHeading>

      <div className="mt-10 grid gap-5 lg:grid-cols-5">
        <Reveal className="rounded-3xl border border-line bg-surface p-7 lg:col-span-3">
          <p className="leading-relaxed text-zinc-300">{t("hero.desc")}</p>
        </Reveal>

        <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl bg-lime p-7 text-black lg:col-span-2">
          <Quote size={72} className="absolute -right-3 -top-3 opacity-15" />
          <p className="relative text-xl font-semibold leading-snug">&ldquo;{t("quote.text")}&rdquo;</p>
          <p className="relative mt-4 text-sm font-medium opacity-70">&mdash; {t("quote.author")}</p>
        </Reveal>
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
