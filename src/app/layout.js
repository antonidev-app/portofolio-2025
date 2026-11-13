import { Fira_Code, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import I18nProvider from './i18n-provider';

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata = {
  title: "Lintang Luthfiantoni — Full Stack Engineer | React Native Developer | Frontend Developer",
  description: "Full-stack engineer specializing in React Native, React/Next.js, and Ruby on Rails/Laravel, with a strong focus on maintainability, automated testing, and CI/CD pipelines across mobile and web.",
  openGraph: {
    title: "Lintang Luthfiantoni — Full Stack Engineer | React Native Developer | Frontend Developer",
    description: "Portfolio: full-stack & mobile projects, case studies, and technical stack.",
    url: "https://antonidev-portofolio.vercel.app",
    siteName: "Antonidev",
    images: [
      {
        url: "https://antonidev-portofolio.vercel.app/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Lintang Portfolio"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Lintang Luthfiantoni — Full Stack Engineer | React Native Developer | Frontend Developer",
    description: "Full-stack & React Native apps, performance, CI/CD.",
    images: ["https://antonidev-portofolio.vercel.app/og-cover.png"]
  },
  alternates: {
    canonical: "https://antonidev-portofolio.vercel.app"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${firaCode.variable} antialiased`}>
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
