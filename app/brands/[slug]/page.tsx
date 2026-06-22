import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, ArrowRight, BadgeCheck, CheckCircle2, Clock3, Search, Wrench } from "lucide-react";
import { BrandLogo } from "@/components/brands/BrandLogo";
import { InlineForm } from "@/components/ui/InlineForm";
import { brands, getBrand } from "@/config/brands";
import { cityConfig } from "@/config/cityConfig";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const brand = getBrand((await params).slug);
  if (!brand) return {};

  const title = `Ремонт кондиционеров ${brand.name} в ${cityConfig.cityPrepositional}`;
  const description = `Ремонт и обслуживание кондиционеров ${brand.name} в ${cityConfig.cityPrepositional}: типовые неисправности, сильные стороны и ограничения бренда. Диагностика с выездом, гарантия до 12 месяцев.`;
  return {
    title,
    description,
    alternates: { canonical: `/brands/${brand.slug}` },
    robots: { index: true, follow: true },
    openGraph: { title, description, type: "article", url: `/brands/${brand.slug}`, modifiedTime: "2026-06-21T00:00:00+03:00" },
  };
}

export default async function BrandPage({ params }: Props) {
  const brand = getBrand((await params).slug);
  if (!brand) notFound();

  const faq = [
    {
      question: `Ремонтируете ли вы все модели ${brand.name}?`,
      answer: `Работаем с большинством бытовых и частью коммерческих систем ${brand.name}. До выезда просим фото шильдика и описание симптома, чтобы проверить документацию и доступность нужных деталей.`,
    },
    {
      question: `Что сообщить мастеру о кондиционере ${brand.name}?`,
      answer: "Нужны полный код внутреннего и наружного блока, код ошибки или характер индикации, год установки и краткое описание: когда появилась проблема и что уже предпринимали.",
    },
    {
      question: "Можно ли заранее назвать точную цену ремонта?",
      answer: "Точную смету называем после диагностики. По модели и симптомам можно определить вероятный диапазон, но одинаковый внешний признак бывает вызван загрязнением, датчиком, утечкой или электроникой.",
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Ремонт кондиционеров ${brand.name} в ${cityConfig.cityPrepositional}`,
      description: brand.summary,
      serviceType: `Ремонт и обслуживание кондиционеров ${brand.name}`,
      areaServed: [cityConfig.cityName, cityConfig.regionName],
      provider: { "@type": "HVACBusiness", name: cityConfig.brandName, url: siteUrl, telephone: cityConfig.phone },
      about: { "@type": "Brand", name: brand.name },
      url: `${siteUrl}/brands/${brand.slug}/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Бренды", item: `${siteUrl}/brands/` },
        { "@type": "ListItem", position: 3, name: brand.name, item: `${siteUrl}/brands/${brand.slug}/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden bg-slate-950 py-12 text-white sm:py-20">
        <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Хлебные крошки" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">Главная</Link><span>/</span><Link href="/brands" className="hover:text-white">Бренды</Link><span>/</span><span className="text-slate-200">{brand.name}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <div className="mb-8 inline-flex rounded-2xl bg-white px-6 py-4 shadow-2xl"><BrandLogo brand={brand} className="h-14 w-52" priority /></div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-cyan-300">{brand.country} · {brand.segment}</p>
              <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Ремонт кондиционеров {brand.name} в {cityConfig.cityPrepositional}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">{brand.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3 text-sm font-bold">
                <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2"><Clock3 className="h-4 w-4 text-cyan-300" /> Выезд сегодня</span>
                <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2"><BadgeCheck className="h-4 w-4 text-cyan-300" /> Гарантия до 12 месяцев</span>
              </div>
            </div>
            <div id="brand-form" className="rounded-3xl bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-blue-600">Ответим в рабочее время</p>
              <h2 className="mb-2 mt-2 text-2xl font-black">Узнать стоимость ремонта</h2>
              <p className="mb-6 text-sm text-slate-600">Оставьте телефон — уточним модель {brand.name} и симптомы.</p>
              <InlineForm serviceName={`Ремонт кондиционера ${brand.name}`} ctaText="Получить консультацию" goalName={`brand_${brand.slug}_submit`} />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white">
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl"><p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">Без рекламного глянца</p><h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">Сильные стороны {brand.name}</h2></div>
            <div className="grid gap-5 md:grid-cols-3">
              {brand.strengths.map((item) => (
                <article key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-7"><CheckCircle2 className="h-8 w-8 text-emerald-500" /><h3 className="mt-5 text-xl font-black text-slate-950">{item.title}</h3><p className="mt-3 leading-relaxed text-slate-600">{item.text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-7 sm:p-9">
              <div className="flex items-center gap-3"><AlertTriangle className="h-7 w-7 text-amber-600" /><h2 className="text-2xl font-black text-slate-950">Что учитывать до покупки и ремонта</h2></div>
              <ul className="mt-6 space-y-4">{brand.limitations.map((item) => <li key={item} className="flex gap-3 leading-relaxed text-slate-700"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-500" />{item}</li>)}</ul>
            </div>
            <div className="rounded-3xl bg-blue-950 p-7 text-white sm:p-9">
              <div className="flex items-center gap-3"><Search className="h-7 w-7 text-cyan-300" /><h2 className="text-2xl font-black">Как диагностируем {brand.name}</h2></div>
              <ul className="mt-6 space-y-4">{brand.serviceFocus.map((item) => <li key={item} className="flex gap-3 leading-relaxed text-blue-100"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />{item}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">Практика сервиса</p>
                <h2 className="mt-3 text-3xl font-black text-slate-950">Типовые симптомы</h2>
                <p className="mt-4 leading-relaxed text-slate-600">Симптом помогает выбрать направление проверки, но не является диагнозом. Менять компрессор или плату без измерений — дорогостоящая ошибка.</p>
                <Link href="/diagnostika-kondicionerov" className="mt-6 inline-flex items-center gap-2 font-black text-blue-600 hover:text-blue-800">Подробнее о диагностике <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <div className="overflow-hidden rounded-3xl border border-slate-200">
                {brand.commonSymptoms.map((item, index) => (
                  <div key={item.symptom} className={`grid gap-2 p-6 sm:grid-cols-[0.8fr_1.2fr] ${index ? "border-t border-slate-200" : ""}`}><p className="font-black text-slate-950">{item.symptom}</p><p className="text-sm leading-relaxed text-slate-600">Проверяем: {item.likelyChecks}.</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blue-600 py-12 text-white">
          <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="rounded-2xl bg-white/15 p-4"><Wrench className="h-8 w-8" /></div>
            <div><p className="text-xs font-black uppercase tracking-[0.18em] text-blue-100">Актуально на 21 июня 2026</p><h2 className="mt-1 text-2xl font-black">Что важно сейчас</h2><p className="mt-2 leading-relaxed text-blue-50">{brand.currentNote}</p></div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-black text-slate-950">Частые вопросы о {brand.name}</h2>
            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {faq.map((item) => <details key={item.question} className="group py-5"><summary className="cursor-pointer list-none pr-8 text-lg font-black text-slate-950 marker:hidden">{item.question}</summary><p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{item.answer}</p></details>)}
            </div>
            <p className="mt-8 text-xs leading-relaxed text-slate-400">{cityConfig.brandName} — независимый сервис. Товарные знаки и логотипы принадлежат их правообладателям и используются для идентификации обслуживаемого оборудования.</p>
          </div>
        </section>
      </div>
    </>
  );
}
