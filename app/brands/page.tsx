import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { BrandLogo } from "@/components/brands/BrandLogo";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { brands } from "@/config/brands";
import { cityConfig } from "@/config/cityConfig";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `Ремонт кондиционеров по брендам в ${cityConfig.cityPrepositional}`,
  description: `Сервис кондиционеров Daikin, Mitsubishi Electric, LG, Samsung, Ballu, Haier, Gree и других брендов в ${cityConfig.cityPrepositional}. Особенности, плюсы, ограничения и типовые неисправности.`,
  alternates: { canonical: "/brands" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `Бренды кондиционеров — ремонт и обслуживание в ${cityConfig.cityPrepositional}`,
    description: "Сравнение особенностей популярных марок и полезная информация по диагностике и обслуживанию.",
    url: "/brands",
  },
};

export default function BrandsPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Бренды кондиционеров, которые мы обслуживаем",
    numberOfItems: brands.length,
    itemListElement: brands.map((brand, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: brand.name,
      url: `${siteUrl}/brands/${brand.slug}/`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.35),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Хлебные крошки" className="mb-8 text-sm text-blue-200"><Link href="/" className="hover:text-white">Главная</Link><span className="mx-2">/</span><span>Бренды</span></nav>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-cyan-300">Экспертный каталог</p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Ремонт и обслуживание кондиционеров по брендам</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">Собрали практические особенности популярных марок: сильные стороны, ограничения, типовые симптомы и то, что важно проверить перед ремонтом. Информация актуализирована 21 июня 2026 года.</p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm text-blue-950">
            <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            <p>Мы — независимый сервис климатической техники, не официальный сервисный центр перечисленных производителей. Это позволяет работать и с новыми, и со снятыми с производства моделями, заранее согласуя вариант запчасти.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <Link key={brand.slug} href={`/brands/${brand.slug}`} className="group flex min-h-64 flex-col rounded-3xl border border-slate-200 bg-slate-50 p-7 transition-all hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-xl hover:shadow-blue-100/60">
                <BrandLogo brand={brand} className="h-14 w-44" />
                <p className="mt-7 text-sm font-bold text-blue-600">{brand.country}</p>
                <h2 className="mt-1 text-xl font-black text-slate-950">Кондиционеры {brand.name}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{brand.segment}</p>
                <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-black text-slate-900 group-hover:text-blue-600">Особенности бренда <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
