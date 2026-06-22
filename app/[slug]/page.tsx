import { notFound } from "next/navigation";
import { Metadata } from "next";
import { servicesPages } from "@/config/servicesPages";
import { cityConfig } from "@/config/cityConfig";
import { Hero } from "@/components/sections/Hero";
import { UrgencySection } from "@/components/sections/Urgency";
import { CalculatorSection } from "@/components/sections/Calculator";
import { AdvantagesSection } from "@/components/sections/Advantages";
import { PricingSection } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reviews } from "@/components/sections/Reviews";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pageData = servicesPages.find((p) => p.slug === slug);
  
  if (!pageData) {
    return {};
  }

  return {
    title: pageData.title.replace("{city}", cityConfig.cityPrepositional),
    description: pageData.description.replace("{city}", cityConfig.cityPrepositional),
    alternates: { canonical: `/${pageData.slug}` },
    openGraph: {
      title: pageData.title.replace("{city}", cityConfig.cityPrepositional),
      description: pageData.description.replace("{city}", cityConfig.cityPrepositional),
    },
  };
}

export async function generateStaticParams() {
  return servicesPages.map((page) => ({
    slug: page.slug,
  }));
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const pageData = servicesPages.find((p) => p.slug === slug);

  if (!pageData) {
    // If it's not a service page, it might be 'kontakty', 'ceny', etc. handled elsewhere or return 404 here
    notFound();
  }

  return (
    <>
      <Hero 
        h1={pageData.h1}
        subtitle={pageData.heroSub}
        serviceContext={pageData.h1.replace("{city}", cityConfig.cityName)}
      />
      {pageData.isProblem && <UrgencySection />}
      
      {/* We can add a specialized SEO block here if dictated by the config */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate lg:prose-lg mx-auto">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">Особенности услуги</h2>
            <p className="text-slate-600 mb-6">
              {pageData.description.replace("{city}", cityConfig.cityPrepositional)} 
              Наши мастера имеют огромный опыт работы с климатической техникой. Мы гарантируем высокое качество и используем только профессиональный инструмент. 
              Заказывая услугу &quot;{pageData.h1.replace(" в {city}", "").toLowerCase()}&quot;, вы получаете быстрый выезд, прозрачную смету и официальную гарантию.
            </p>
            <p className="text-slate-600">
               В {cityConfig.cityPrepositional} и области мы работаем без выходных, стараясь приехать в день обращения. В наличии оригинальные запчасти и качественные аналоги для большинства брендов: Daikin, Mitsubishi, LG, Samsung, Ballu и других.
            </p>
          </div>
        </div>
      </section>

      <CalculatorSection />
      <PricingSection />
      <AdvantagesSection />
      <Reviews />
      <FAQ />
      <FinalCTA />
    </>
  );
}
