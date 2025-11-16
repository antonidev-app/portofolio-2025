'use client'

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { certificates } from "../../../data/certificates";
import Link from "next/link";

export default function CertificatesSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="certificates" className="mt-20 scroll-mt-24">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">
          <span className="text-violet-400">#</span>{t('sections.certificates')}
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {certificates.map((c) => (
          <motion.article
            key={c.slug ?? c.title}
            className="group relative w-full rounded-md border border-white/20 bg-zinc-900/40 p-0 overflow-hidden hover:border-violet-500/50 transition-colors"
            variants={fadeIn}
            initial="show"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
          >
            <div className="relative w-full h-1">
              <div className="absolute inset-0 bg-linear-to-tr from-violet-600/25 via-transparent to-transparent"></div>
            </div>
            <div className="relative h-36 w-full">
              <Image
                src={c.image}
                alt={`${c.title} banner`}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover opacity-80 transition-transform duration-300 group-hover:scale-[1.03]"
                priority={false}
              />
              <div className="absolute inset-0 bg-linear-to-r from-violet-600/25 via-transparent to-transparent"></div>
              <span className="absolute bottom-2 left-2 inline-flex items-center text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">
                #{c.slug}
              </span>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center text-[11px] px-2 py-1 border border-white/20 bg-zinc-900/60 text-zinc-200">#{c.slug}</span>
                <div className="h-2 w-2 rounded-full bg-violet-500/80 group-hover:bg-violet-400 transition-colors"></div>
              </div>
              <h3 className="text-lg font-semibold text-white">
                {c.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                {c.issuer} • {c.issueDate}
              </p>

              <div className="mt-4 flex gap-4 text-sm">
                {c.credentialUrl && (
                  <Link
                    href={c.credentialUrl}
                    className="text-zinc-400 hover:text-white"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('certificates.viewCredential', { defaultValue: 'View Credential' })}
                  </Link>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}