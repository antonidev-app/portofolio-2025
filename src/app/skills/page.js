import "../i18n";

import Header from "../components/home/Header";
import Sidebar from "../components/home/Sidebar";
import AllSkillsSection from "../components/skills/AllSkillsSection";
import Footer from "../components/home/Footer";
import CertificatesSection from "../components/skills/CertificatesSection";

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-[#1f1f29] text-zinc-200 antialiased">
      <Header />
      <Sidebar />

      <main className="mx-auto max-w-6xl px-8 pt-8 pb-24">
        <AllSkillsSection />
        <CertificatesSection />
      </main>

      <Footer />
    </div>
  );
}