'use client'

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "../../../data/projects";
import { personalProjects } from "../../../data/personal-projects";
import ProjectCard from "./ProjectCard";
import FilterTabs from "./FilterTabs";

const all = [...projects, ...personalProjects.map((p) => ({ ...p, category: "personal" }))];
const options = ["all", "case-study", ...new Set(all.map((p) => p.category))];

export default function ProjectsExplorer() {
  const [active, setActive] = useState("all");
  const visible =
    active === "all"
      ? all
      : active === "case-study"
        ? all.filter((p) => p.caseStudy)
        : all.filter((p) => p.category === active);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-14 pb-24">
      <FilterTabs options={options} active={active} onChange={setActive} />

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
