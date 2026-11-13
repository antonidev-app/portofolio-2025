'use client'

import { useTranslation } from "react-i18next";
import PageHero from "../ui/PageHero";

export default function SkillsPageHero() {
  const { t } = useTranslation();
  return <PageHero eyebrow="TECH STACK" title={t("sections.skills")} description={t("pages.skillsDesc")} />;
}
