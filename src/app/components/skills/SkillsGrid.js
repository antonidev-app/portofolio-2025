'use client'

import { useTranslation } from "react-i18next";
import Reveal from "../ui/Reveal";
import { skills } from "../../../data/skills";

export default function SkillsGrid() {
  const { t } = useTranslation();

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {skills.map((s, i) => (
        <Reveal
          key={s.slug ?? s.title}
          delay={i * 0.05}
          className={`group rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent/50 ${
            s.items.length > 12 ? "md:col-span-2 md:row-span-2" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span className="h-2 w-2 rounded-full bg-accent/70 transition-colors group-hover:bg-lime" />
          </div>
          <h3 className="mt-3 text-lg font-semibold text-white">{t(s.titleKey, { defaultValue: s.title })}</h3>
          <p className="mt-1 text-sm text-zinc-400">{t(s.descriptionKey, { defaultValue: s.description })}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {s.items.map((item) => (
              <span
                key={`${s.slug}-${item}`}
                className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
