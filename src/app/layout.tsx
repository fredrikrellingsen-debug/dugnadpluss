import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

function resolveMetadataBase(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      return new URL(raw);
    } catch {
      return undefined;
    }
  }
  return undefined;
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: 'DugnadPluss – Enkel digital dugnad med høyere fortjeneste til laget',
    template: '%s | DugnadPluss',
  },
  description:
    'Start lønnsom dugnad for idrettslag, skoleklasse eller korps. Egne salgssider for hvert barn, større pakninger til lavere pris og full oversikt i lagportalen.',
  openGraph: {
    type: 'website',
    locale: 'nb_NO',
    siteName: 'DugnadPluss',
    title: 'DugnadPluss – Enkel digital dugnad med høyere fortjeneste til laget',
    description:
      'Mer for pengene for støttespillere og høyere fortjeneste til laget. Unike salgssider for hvert barn og komplett oversikt for lagleder og foreldre.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nb" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#1D4ED8]/15 selection:text-[#1D4ED8]">
        <a
          href="#hovedinnhold"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1D4ED8] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Hopp til hovedinnhold
        </a>
        <Navbar />
        <main id="hovedinnhold" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
