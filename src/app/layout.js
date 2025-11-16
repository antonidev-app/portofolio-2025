import { Fira_Code } from "next/font/google";
import "./globals.css";
import I18nProvider from './i18n-provider';

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

export const metadata = {
  title: "Lintang Luthfiantoni — Mobile & Front-End Developer",
  description: "Mobile & Front-End Developer (React Native, React, TypeScript). 5+ years experience delivering cross-platform apps, performance optimization, state management, CI/CD.",
  openGraph: {
    title: "Lintang Luthfiantoni — Mobile & Front-End Developer",
    description: "Portfolio: real-world apps, case studies, and technical stack.",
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
    title: "Lintang Luthfiantoni — Mobile & Front-End Developer",
    description: "Cross-platform apps, performance, CI/CD.",
    images: ["https://antonidev-portofolio.vercel.app/og-cover.png"]
  },
  alternates: {
    canonical: "https://antonidev-portofolio.vercel.app"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${firaCode.variable} antialiased`}>
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
