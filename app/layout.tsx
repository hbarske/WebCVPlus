import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter, Orbitron } from 'next/font/google';
import CockpitSidebar from '@/components/CockpitSidebar';
import SiteFooter from '@/components/SiteFooter';
import { SITE_URL, profile } from '@/data/profile';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const orbitron = Orbitron({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-orbitron', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} – ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    locale: 'fr_CH',
    url: '/',
    siteName: profile.name,
    title: `${profile.name} – ${profile.title}`,
    description: profile.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} – ${profile.title}`,
    description: profile.description,
  },
};

export const viewport: Viewport = {
  themeColor: '#0B1030',
};

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  url: SITE_URL,
  address: { '@type': 'PostalAddress', addressLocality: 'Genève', addressCountry: 'CH' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'EPFL – École polytechnique fédérale de Lausanne' },
    { '@type': 'CollegeOrUniversity', name: "EIG – École d'ingénieurs de Genève" },
  ],
  knowsLanguage: ['fr', 'en', 'de'],
  sameAs: [profile.linkedin, profile.github],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${orbitron.variable}`}>
      <body>
        <a href="#contenu" className="skip">
          Aller au contenu
        </a>
        <div className="shell">
          <div className="stars" aria-hidden="true" />
          <div className="planets" aria-hidden="true">
            <div className="pl-orbit" />
            <div className="pl-big" />
            <div className="pl-ring" />
            <div className="pl-small" />
          </div>
          <div className="wrap">
            <CockpitSidebar />
            <main id="contenu" className="content">
              {children}
              <SiteFooter />
            </main>
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
