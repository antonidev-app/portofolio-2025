'use client'

import { Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Link from "next/link";

export default function ContactsSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="contacts" className="mt-20 scroll-mt-24">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">
          <span className="text-violet-400">#</span>{t('sections.contacts')}
        </h2>
        <Link
          href="mailto:luthfiantoni027@gmail.com"
          className="text-zinc-400 hover:text-white text-sm"
        >
          {t('contacts.sayHello')}
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.article
          className="group relative w-full rounded-md border border-white/20 bg-zinc-900/40 p-4 overflow-hidden hover:border-violet-500/50 transition-colors"
          variants={fadeIn}
          initial="show"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-white">{t('contacts.email.title')}</h3>
          <p className="mt-2 text-sm text-zinc-400">
            {t('contacts.email.desc')}
          </p>
          <div className="mt-3">
            <Link
              href="mailto:luthfiantoni027@gmail.com"
              className="inline-flex items-center rounded-md border border-violet-500/50 bg-violet-500/10 px-3 py-1 text-sm text-violet-300 hover:bg-violet-500/20"
            >
              {t('contacts.email.send')}
            </Link>
          </div>
        </motion.article>

        <motion.article
          className="group relative w-full rounded-md border border-white/20 bg-zinc-900/40 p-4 overflow-hidden hover:border-violet-500/50 transition-colors"
          variants={fadeIn}
          initial="show"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-white">{t('contacts.socials.title')}</h3>
          <p className="mt-2 text-sm text-zinc-400">
            {t('contacts.socials.desc')}
          </p>
          <div className="mt-3 flex items-center gap-4">
            <Link
              href="https://github.com/antoniluthfi"
              target="_blank"
              aria-label="github"
              className="flex h-8 w-8 items-center justify-center text-xs rounded-md border border-violet-500/50 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20"
            >
              <Github />
            </Link>
            <Link
              href="https://www.linkedin.com/in/lintang-luthfiantoni-4747a61ab/"
              target="_blank"
              aria-label="linkedin"
              className="flex h-8 w-8 items-center justify-center text-xs rounded-md border border-violet-500/50 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20"
            >
              <Linkedin />
            </Link>
          </div>
        </motion.article>
      </div>
    </section>
  );
}