import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { YandexMetrika } from '@/components/metrika/YandexMetrika';
import { cityConfig } from '@/config/cityConfig';
import { siteUrl } from '@/lib/site';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `Установка и ремонт кондиционеров в ${cityConfig.cityPrepositional} — выезд сегодня, гарантия до 12 месяцев`,
  description: `Установка, ремонт, чистка и заправка кондиционеров в ${cityConfig.regionName}. Срочный выезд мастера, честные цены, гарантия до 12 месяцев. Оставьте заявку онлайн.`,
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: cityConfig.brandName,
    title: `Установка и ремонт кондиционеров в ${cityConfig.cityPrepositional}`,
    description: `Выездной сервис кондиционеров в ${cityConfig.regionName}: установка, ремонт, чистка и заправка.`,
  },
  twitter: { card: 'summary_large_image' },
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
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: cityConfig.brandName,
    url: siteUrl,
    telephone: cityConfig.phone,
    email: cityConfig.email,
    areaServed: [cityConfig.cityName, cityConfig.regionName],
    openingHours: 'Mo-Su 08:00-22:00',
    priceRange: '₽₽',
  };

  return (
    <html lang="ru" data-scroll-behavior="smooth" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="antialiased font-sans text-slate-800 bg-[#f8fafc] flex flex-col min-h-screen">
        <YandexMetrika />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, '\\u003c') }} />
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
