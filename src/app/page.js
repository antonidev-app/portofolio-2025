import "./i18n";

import Header from "./components/home/Header";
import Sidebar from "./components/home/Sidebar";
import HeroSection from "./components/home/HeroSection";
import QuoteSection from "./components/home/QuoteSection";
import SkillsSection from "./components/home/SkillsSection";
import ProjectsSection from "./components/home/ProjectsSection";
import ContactsSection from "./components/home/ContactsSection";
import Footer from "./components/home/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1f1f29] text-zinc-200 antialiased">
      <Header />
      <Sidebar />

      <main className="mx-auto max-w-6xl px-8 pt-8 pb-24">
        <HeroSection />
        <QuoteSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactsSection />
      </main>

      <Footer />
    </div>
  );
}
