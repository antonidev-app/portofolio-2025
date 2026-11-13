'use client'

import { useTranslation } from "react-i18next";
import PageHero from "../ui/PageHero";
import { projects } from "../../../data/projects";
import { personalProjects } from "../../../data/personal-projects";

export default function ProjectsPageHero() {
  const { t } = useTranslation();
  return (
    <PageHero eyebrow={`${projects.length + personalProjects.length} WORKS`} title={t("sections.projects")} description={t("pages.projectsDesc")} />
  );
}
