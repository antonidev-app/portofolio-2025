'use client'

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { projects } from "../../../data/projects";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../projects/ProjectCard";
import FilterTabs from "../projects/FilterTabs";

export default function ProjectsSection() {
  const { t } = useTranslation();
  const featured = projects.filter((p) => p.featured);
  const categories = ["all", ...new Set(featured.map((p) => p.category))];
  const [active, setActive] = useState("all");
  const visible = active === "all" ? featured : featured.filter((p) => p.category === active);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <SectionHeading
        index="03 / WORK"
        title={t("sections.projects")}
        action={
          <Link href="/projects" className="text-sm text-zinc-400 hover:text-white">
            {t("sections.viewAll")} →
          </Link>
        }
      />

      <Reveal className="mt-8">
        <FilterTabs options={categories} active={active} onChange={setActive} />
      </Reveal>

      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
