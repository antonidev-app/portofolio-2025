'use client'

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import Link from "next/link";
import { experience } from "../../../data/experience";

const badges = [
  { label: "React Native", cls: "-left-2 top-8 sm:-left-8", r: "-6deg", d: "0s" },
  { label: "Next.js", cls: "-right-2 top-24 sm:-right-6", r: "5deg", d: "1.2s" },
  { label: "Rails", cls: "-left-2 bottom-20 sm:-left-10", r: "4deg", d: "2.4s" },
];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
});

export default function HeroSection() {
  const { t } = useTranslation();
  const current = experience[0];

  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent-strong/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 pb-24 pt-14 md:grid-cols-[1.15fr_1fr] md:pt-20">
        <div className="min-w-0">
          <motion.p {...rise()} className="font-mono text-sm font-medium text-accent">
            {t("hero.eyebrow")}
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Full Stack{" "}
            <span className="bg-gradient-to-r from-accent to-lime bg-clip-text text-transparent">Engineer</span>
            <br />& React Native Developer
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {t("hero.tagline")}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/#contacts"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-accent-strong pl-6 pr-1.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong/90"
            >
              {t("hero.cta")}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:translate-x-0.5">
                <ArrowRight size={16} />
              </span>
            </Link>
            <a
              href="/Lintang_Luthfiantoni_Resume.pdf"
              download
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
            >
              <Download size={16} />
              {t("hero.downloadCv")}
            </a>
            <div className="flex items-center gap-2">
              <Link
                href="https://github.com/antoniluthfi"
                target="_blank"
                aria-label="github"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
              >
                <Github size={17} />
              </Link>
              <Link
                href="https://www.linkedin.com/in/lintang-luthfiantoni-4747a61ab/"
                target="_blank"
                aria-label="linkedin"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
              >
                <Linkedin size={17} />
              </Link>
            </div>
          </motion.div>

          <motion.div {...rise(0.4)} className="mt-10 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2">
              <MapPin size={13} className="text-accent" />
              Banjarbaru, Indonesia
            </span>
            {current && (
              <span className="inline-flex max-w-full items-center gap-3 rounded-2xl border border-line bg-surface/70 px-4 py-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>
                  {t("hero.currently")}: <span className="text-zinc-200">{current.title}</span> @ {current.company}
                </span>
              </span>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative aspect-[4/5]">
            {/* shapes behind the portrait */}
            <div className="absolute inset-x-0 bottom-0 top-[14%] translate-x-4 translate-y-3 -skew-x-6 rounded-[2.5rem] bg-lime" />
            <div className="absolute inset-x-0 bottom-0 top-[14%] -translate-x-3 skew-x-3 rounded-[2.5rem] bg-accent-strong/80" />
            <div className="absolute inset-x-0 bottom-0 top-[14%] rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-accent-strong to-[#0d4a22]" />

            {/* cutout portrait: head rises above the panel, bottom is clipped to the panel's rounded corners */}
            <div className="absolute inset-x-0 -top-[2%] bottom-0 [clip-path:inset(0_-20%_0_-20%_round_0_0_2.5rem_2.5rem)]">
              <Image
                src="/images/hero-cutout.webp"
                alt="Lintang Luthfiantoni"
                fill
                priority
                sizes="(min-width: 768px) 380px, 90vw"
                className="object-contain object-bottom drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>

          {badges.map((b) => (
            <span
              key={b.label}
              className={`float absolute ${b.cls} rounded-2xl border border-white/15 bg-surface/80 px-3.5 py-2 font-mono text-xs text-white shadow-xl backdrop-blur-md`}
              style={{ "--r": b.r, animationDelay: b.d }}
            >
              {b.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
