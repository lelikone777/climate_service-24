import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { YandexMetrika } from '@/components/metrika/YandexMetrika';
import { cityConfig } from '@/config/cityConfig';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: `Установка и ремонт кондиционеров в ${cityConfig.cityPrepositional} — выезд сегодня, гарантия до 12 месяцев`,
  description: `Установка, ремонт, чистка и заправка кондиционеров в ${cityConfig.regionName}. Срочный выезд мастера, честные цены, гарантия до 12 месяцев. Оставьте заявку онлайн.`,
};

import { Suspense } from 'react';
import { Header } from '@/components/layout/Header';
import { MobileActions } from '@/components/layout/MobileActions';
import { LeadModal } from '@/components/ui/LeadModal';
import { Footer } from '@/components/layout/Footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <head>
        <YandexMetrika />
      </head>
      <body className="antialiased font-sans text-slate-800 bg-[#f8fafc] flex flex-col min-h-screen">
        <Header />
        <main className="pt-[80px] lg:pt-[80px] flex-1 w-full">
          {children}
        </main>
        <Footer />
        <MobileActions />
        <Suspense fallback={null}>
          <LeadModal />
        </Suspense>
      </body>
    </html>
  );
}
