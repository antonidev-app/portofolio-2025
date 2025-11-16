'use client'

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { skills } from "../../../data/skills";

function skillImage(slug) {
  switch (slug) {
    case "languages":
      return "/file.svg";
    case "frameworks":
      return "/next.svg";
    case "database":
      return "/globe.svg";
    case "tools":
      return "/vercel.svg";
    case "os":
      return "/window.svg";
    case "others":
      return "/file.svg";
    case "frontend":
      return "/next.svg";
    case "mobile":
      return "/globe.svg";
    case "tooling":
      return "/vercel.svg";
    default:
      return "/window.svg";
  }
}

export default function SkillsSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="skills" className="mt-20 scroll-mt-24">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">
          <span className="text-violet-400">#</span>{t('sections.skills')}
        </h2>
        <a href="/skills" className="text-zinc-400 hover:text-white text-sm">{t('sections.viewAll')}</a>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {skills.map((s) => (
          <motion.article
            key={s.slug ?? s.title}
            className="group relative w-full border border-white p-0 overflow-hidden"
            variants={fadeIn}
            initial="show"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
          >
            <div className="relative h-28 w-full">
              <Image
                src={skillImage(s.slug)}
                alt={`${s.title} banner`}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover opacity-80 transition-transform duration-300 group-hover:scale-[1.03]"
                priority={false}
              />
              <div className="absolute inset-0 bg-linear-to-r from-violet-600/25 via-transparent to-transparent"></div>
              <span className="absolute bottom-2 left-2 text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">
                #{s.slug}
              </span>
            </div>

            <div className="p-4">
              <h3 className="text-lg font-semibold text-white">
                {t(s.titleKey, { defaultValue: s.title })}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                {t(s.descriptionKey, { defaultValue: s.description })}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span
                    key={`${s.slug}-${item}`}
                    className="inline-flex items-center border border-violet-500 px-2 py-1 text-xs text-violet-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}