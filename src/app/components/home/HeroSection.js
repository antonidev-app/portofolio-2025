'use client'

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Link from "next/link";

export default function HeroSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };
  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  return (
    <motion.section
      id="home"
      className="grid grid-cols-1 md:grid-cols-2 items-center gap-4 scroll-mt-24"
      variants={stagger}
      initial="show"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div className="flex flex-col gap-6" variants={fadeIn}>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold leading-tight">
          Lintang Luthfiantoni — <span className="text-violet-400">Full Stack</span> Engineer | <span className="text-violet-400">React Native</span> Developer | <span className="text-violet-400">Frontend</span> Developer
        </h1>

        <p className="w-full text-sm sm:text-base text-zinc-400">
          {t('hero.desc')}
        </p>

        <div className="flex items-center gap-4">
          <Link
            href="#contacts"
            className="inline-flex items-center rounded-md border border-violet-500/50 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300 hover:bg-violet-500/20"
          >
            {t('hero.cta')}
          </Link>
        </div>
      </motion.div>

      <div className="relative">
        <div className="relative mx-auto w-full max-w-sm">
          <Image
            src="/images/hero.png"
            alt="Hero"
            width={469}
            height={386}
            className="w-full rounded-lg object-cover grayscale"
            priority
          />
          <div className="absolute -left-12 top-12 h-24 w-24 border-2 border-violet-500"></div>
          <div className="absolute left-8 top-32 h-24 w-24 border border-violet-500"></div>
          <div className="absolute -right-10 top-28 grid grid-cols-6 gap-1 p-2">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-sm bg-zinc-300/70"></span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}