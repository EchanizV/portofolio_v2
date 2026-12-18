import type { Metadata } from "next";
import "@fontsource-variable/inter/standard.css";
import "./globals.css";
import { fullName, profile } from "@/portfolio";

const title = fullName + " — " + profile.role;
const description = `Portfolio de ${fullName}, développeur basé en ${profile.location}. Sites web, applications mobiles, logiciels de bureau et analyse de données.`;
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(domain ? `https://${domain}` : "http://localhost:3000"),
  title,
  description,
  openGraph: { type: "website", title, description, locale: "fr_FR" },
};

// Choisir le thème avant le premier affichage évite un flash clair au chargement.
const initTheme = `
  try {
    if (localStorage.getItem('theme') === 'dark') document.documentElement.dataset.theme = 'dark'
  } catch {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
