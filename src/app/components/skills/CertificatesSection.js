'use client'

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import Link from "next/link";
import { certificates } from "../../../data/certificates";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function CertificatesSection() {
  const { t } = useTranslation();

  return (
    <section id="certificates" className="border-t border-line bg-surface/40 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading index="CREDENTIALS" title={t("sections.certificates")}>
          {t("pages.certificatesDesc")}
        </SectionHeading>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal
              key={c.slug ?? c.title}
              delay={(i % 3) * 0.06}
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-accent/50"
            >
              <div className="relative h-36 overflow-hidden bg-surface-2">
                <Image
                  src={c.image}
                  alt={`${c.title} banner`}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
                  <BadgeCheck size={13} className="text-lime" />
                  {c.issuer}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold text-white">{c.title}</h3>
                <p className="mt-1 font-mono text-xs text-zinc-500">{c.issueDate}</p>

                {c.credentialUrl && (
                  <Link
                    href={c.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-sm font-medium text-accent transition-colors hover:text-lime"
                  >
                    {t("certificates.viewCredential")} <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
