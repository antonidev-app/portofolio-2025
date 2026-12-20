import "./i18n";

import Header from "./components/home/Header";
import HeroSection from "./components/home/HeroSection";
import MarqueeSection from "./components/home/MarqueeSection";
import AboutSection from "./components/home/AboutSection";
import ExperienceSection from "./components/home/ExperienceSection";
import ProjectsSection from "./components/home/ProjectsSection";
import AskMeSection from "./components/home/AskMeSection";
import ContactsSection from "./components/home/ContactsSection";
import Footer from "./components/home/Footer";
import Script from "next/script";
import { SITE_URL } from "../lib/site";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-zinc-200 antialiased">
      <Header />

      <main>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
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
            "url": SITE_URL,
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
