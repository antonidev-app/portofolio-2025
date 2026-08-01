import "../../i18n";

import Header from "../../components/home/Header";
import Sidebar from "../../components/home/Sidebar";
import Footer from "../../components/home/Footer";
import ProjectDetailSection from "../../components/projects/ProjectDetailSection";
import { projects } from "../../../data/projects";
import { personalProjects } from "../../../data/personal-projects";
import { notFound } from "next/navigation";

const allProjects = [...projects, ...personalProjects];

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.title} — Lintang Luthfiantoni`,
    description: project.description ?? project.title,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#1f1f29] text-zinc-200 antialiased">
      <Header />
      <Sidebar />

      <main className="mx-auto max-w-6xl px-8 pt-8 pb-24">
        <ProjectDetailSection project={project} />
      </main>

      <Footer />
    </div>
  );
}
