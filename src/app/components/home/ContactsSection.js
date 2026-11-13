'use client'

import { useState } from "react";
import { ArrowRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import Reveal from "../ui/Reveal";

const EMAIL = "luthfiantoni027@gmail.com";
// Opens Gmail compose in a new tab, so it works even without a desktop mail client (unlike mailto:).
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Hello Lintang")}`;

export default function ContactsSection() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t("cta.copy"), EMAIL);
    }
  }

  return (
    <section id="contacts" className="relative scroll-mt-24 overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-56 -skew-x-12 rounded-[3rem] bg-white/[0.05]" />
      <div className="pointer-events-none absolute -right-20 bottom-24 h-64 w-52 -skew-x-12 rounded-[3rem] bg-accent-strong/20" />

      <div className="relative mx-auto max-w-6xl px-6 py-28">
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl">
            {t("cta.title")}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-zinc-400">{t("cta.desc")}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={GMAIL_COMPOSE}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-accent-strong pl-7 pr-1.5 text-base font-semibold text-white transition-colors hover:bg-accent-strong/90"
            >
              {t("cta.button")}
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:translate-x-1">
                <ArrowRight size={18} />
              </span>
            </Link>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-14 items-center gap-2 rounded-full border border-line px-6 text-base font-medium text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
            >
              {copied ? <Check size={16} className="text-lime" /> : <Copy size={16} />}
              {copied ? t("cta.copied") : t("cta.copy")}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-20 border-t border-line pt-10">
          <h3 className="text-2xl font-bold text-white">{t("cta.getInTouch")}</h3>
          <p className="mt-3 text-zinc-400">
            {t("cta.businessInquiry")}{" "}
            <button
              type="button"
              onClick={copyEmail}
              title={t("cta.copy")}
              className="text-white underline underline-offset-4 hover:text-lime"
            >
              {EMAIL}
            </button>
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { href: GMAIL_COMPOSE, label: "email", Icon: Mail },
              { href: "https://github.com/antoniluthfi", label: "github", Icon: Github },
              { href: "https://www.linkedin.com/in/lintang-luthfiantoni-4747a61ab/", label: "linkedin", Icon: Linkedin },
            ].map(({ href, label, Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-black"
              >
                <Icon size={19} />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
