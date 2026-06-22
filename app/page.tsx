import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CalculatorSection } from "@/components/sections/Calculator";
import { ParallaxSection } from "@/components/sections/Parallax";
import { AdvantagesSection } from "@/components/sections/Advantages";
import { PricingSection } from "@/components/sections/Pricing";
import { Reviews } from "@/components/sections/Reviews";
import { BrandsSection } from "@/components/sections/Brands";
import { MapSection } from "@/components/sections/MapSection";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { cityConfig } from "@/config/cityConfig";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero 
        h1={`Установка и ремонт кондиционеров в {city} с выездом сегодня`}
        subtitle="Монтаж, чистка, заправка фреоном и срочный ремонт сплит-систем. Гарантия до 12 месяцев. Работаем без выходных."
        serviceContext="Общая заявка с главной"
      />
      <ServicesGrid />
      <CalculatorSection />
      <ParallaxSection />
      <AdvantagesSection />
      <PricingSection />
      <Reviews />
      <BrandsSection />
      <MapSection />
      <FAQ />
      <FinalCTA />
    </>
  );
}
