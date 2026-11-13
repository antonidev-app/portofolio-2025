'use client'

import { useTranslation } from "react-i18next";
import PageHero from "../ui/PageHero";

export default function ProjectsPageHero() {
  const { t } = useTranslation();
  return <PageHero title={t("sections.projects")} description={t("pages.projectsDesc")} />;
}
