'use client'

import { useTranslation } from "react-i18next";
import Link from "next/link";

export default function Footer() {
  const { t } = useTranslation();
  const links = [
    ["/#home", "home"],
    ["/projects", "projects"],
    ["/skills", "skills"],
    ["/#experience", "experience"],
    ["/#contacts", "contacts"],
  ];

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} <span className="font-semibold text-white">Lintang Luthfiantoni</span>
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
          {links.map(([href, key]) => (
            <Link key={key} href={href} className="text-zinc-500 transition-colors hover:text-white">
              {t(`nav.${key}`)}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
