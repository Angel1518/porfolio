import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Hanken_Grotesk, Unbounded } from 'next/font/google';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { getPublicData } from '@/lib/public-data';

import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const { content } = await getPublicData();
  return {
    metadataBase: new URL('https://angel1518.github.io'),
    title: { default: content.siteName, template: `%s · ${content.siteName}` },
    description: content.siteDescription,
  };
}

const heading = Unbounded({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-heading' });
const body = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-body' });
const fonts = `${heading.variable} ${body.variable}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={`${fonts} scroll-smooth`} lang="es">
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-zinc-900 antialiased">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
