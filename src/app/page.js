import "./i18n";

import Header from "./components/home/Header";
import Sidebar from "./components/home/Sidebar";
import HeroSection from "./components/home/HeroSection";
import QuoteSection from "./components/home/QuoteSection";
import SkillsSection from "./components/home/SkillsSection";
import ExperienceSection from "./components/home/ExperienceSection";
import ProjectsSection from "./components/home/ProjectsSection";
import AskMeSection from "./components/home/AskMeSection";
import ContactsSection from "./components/home/ContactsSection";
import Footer from "./components/home/Footer";
import Script from "next/script";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1f1f29] text-zinc-200 antialiased">
      <Header />
      <Sidebar />

      <main className="mx-auto max-w-6xl px-8 pt-8 pb-24">
        <HeroSection />
        <QuoteSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <AskMeSection />
        <ContactsSection />
      </main>

      <Footer />

      <Script
        id="person-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Lintang Luthfiantoni",
            "url": "https://antonidev-portofolio.vercel.app",
            "jobTitle": "Full Stack Engineer | React Native Developer | Frontend Developer",
            "knowsAbout": ["React Native", "React", "Next.js", "TypeScript", "Ruby on Rails", "CI/CD", "Firebase"],
            "sameAs": [
              "https://github.com/antoniluthfi",
              "https://www.linkedin.com/in/lintang-luthfiantoni-4747a61ab/"
            ]
          })
        }}
      />
    </div>
  );
}
