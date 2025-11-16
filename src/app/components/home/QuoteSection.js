'use client'

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function QuoteSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.section
      className="mt-20 flex justify-center"
      variants={fadeIn}
      initial="show"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex w-fit flex-col">
        <div className="relative w-fit rounded-md border border-white/20 bg-zinc-900/40 p-8 z-20">
          <p className="text-center md:text-left text-2xl leading-relaxed">
            {`“${t('quote.text')}”`}
          </p>
        </div>

        <div className="relative w-fit rounded-md border border-white/20 bg-zinc-900/40 p-4 self-end">
          <span className="text-zinc-400 text-sm">– {t('quote.author')}</span>
        </div>
      </div>
    </motion.section>
  );
}