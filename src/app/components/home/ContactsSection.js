'use client'

import { Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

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
        <a href="mailto:luthfiantoni027@gmail.com" className="text-zinc-400 hover:text-white text-sm">{t('contacts.sayHello')}</a>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.article
          className="relative w-full border border-white p-4"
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
            <a href="mailto:luthfiantoni027@gmail.com" className="inline-flex items-center border border-violet-500 px-3 py-1 text-sm text-violet-400 hover:bg-zinc-800">
              {t('contacts.email.send')}
            </a>
          </div>
        </motion.article>

        <motion.article
          className="relative w-full border border-white p-4"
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
            <a
              href="https://github.com/antoniluthfi"
              aria-label="github"
              className="flex h-8 w-8 items-center justify-center text-xs border border-violet-500 text-violet-400 hover:bg-zinc-800"
            >
              <Github />
            </a>
            <a
              href="https://www.linkedin.com/in/lintang-luthfiantoni-4747a61ab/"
              aria-label="linkedin"
              className="flex h-8 w-8 items-center justify-center text-xs border border-violet-500 text-violet-400 hover:bg-zinc-800"
            >
              <Linkedin />
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
}