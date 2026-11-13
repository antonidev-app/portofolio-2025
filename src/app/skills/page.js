import "../i18n";

import Header from "../components/home/Header";
import Footer from "../components/home/Footer";
import SkillsPageHero from "../components/skills/SkillsPageHero";
import AllSkillsSection from "../components/skills/AllSkillsSection";
import CertificatesSection from "../components/skills/CertificatesSection";

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-background text-zinc-200 antialiased">
      <Header />

      <main>
        <SkillsPageHero />
        <AllSkillsSection />
        <CertificatesSection />
      </main>

      <Footer />
    </div>
  );
}
