import { Metadata } from "next";
import { cityConfig } from "@/config/cityConfig";
import { PricingSection } from "@/components/sections/Pricing";
import { CalculatorSection } from "@/components/sections/Calculator";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: `Цены на ремонт и установку кондиционеров в ${cityConfig.cityPrepositional}`,
  description: `Актуальные цены на все услуги по климатической технике в ${cityConfig.regionName}. Прозрачный прайс без скрытых платежей.`,
  alternates: { canonical: "/ceny" },
};

export default function PricingPage() {
  return (
    <>
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-6">
            Цены на услуги в {cityConfig.cityPrepositional}
          </h1>
          <p className="text-lg text-slate-600">
            Ознакомьтесь с примерными ценами. Окончательную стоимость работ мастер рассчитает после диагностики на месте.
          </p>
        </div>
      </section>
      
      <PricingSection />
      <CalculatorSection />
      <FAQ />
      <FinalCTA />
    </>
  );
}
