import "../i18n";

import Header from "../components/home/Header";
import Footer from "../components/home/Footer";
import ProjectsPageHero from "../components/projects/ProjectsPageHero";
import ProjectsExplorer from "../components/projects/ProjectsExplorer";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-zinc-200 antialiased">
      <Header />

      <main>
        <ProjectsPageHero />
        <ProjectsExplorer />
      </main>

      <Footer />
    </div>
  );
}
