import "../../i18n";

import Header from "../../components/home/Header";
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
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const index = allProjects.indexOf(project);
  const next = allProjects[(index + 1) % allProjects.length];

  return (
    <div className="min-h-screen bg-background text-zinc-200 antialiased">
      <Header />

      <main>
        <ProjectDetailSection project={project} next={next.slug === project.slug ? null : next} />
      </main>

      <Footer />
    </div>
  );
}
