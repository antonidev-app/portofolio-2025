import "../i18n";

import Header from "../components/home/Header";
import Sidebar from "../components/home/Sidebar";
import RealWorldProjectsSection from "../components/projects/RealWorldProjectsSection";
import PersonalProjectsSection from "../components/projects/PersonalProjectsSection";
import Footer from "../components/home/Footer";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#1f1f29] text-zinc-200 antialiased">
      <Header />
      <Sidebar />

      <main className="mx-auto max-w-6xl px-8 pt-8 pb-24">
        <RealWorldProjectsSection />
        <PersonalProjectsSection />
      </main>

      <Footer />
    </div>
  );
}