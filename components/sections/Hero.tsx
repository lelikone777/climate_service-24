"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { cityConfig } from "@/config/cityConfig";
import { InlineForm } from "@/components/ui/InlineForm";

interface HeroProps {
  h1: string;
  subtitle: string;
  image: string;
  serviceContext: string;
  badges?: string[];
}

export function Hero({ h1, subtitle, image, serviceContext, badges }: HeroProps) {
  const defaultBadges = [
    "Выезд от 30 минут", 
    "Работаем без выходных", 
    "Оплата после работы", 
    "Гарантия до 12 месяцев"
  ];
  const displayBadges = badges || defaultBadges;

  return (
    <section className="pt-8 pb-8 lg:pt-12 lg:pb-12 overflow-hidden bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:grid-rows-1">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5 }}
          className="lg:col-span-8 bg-gradient-to-br from-blue-900 to-blue-800 rounded-[2.5rem] p-8 lg:p-10 relative overflow-hidden flex flex-col justify-between shadow-2xl"
        >
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-white text-xs font-bold mb-6">
              <span className="text-cyan-400">★</span> {cityConfig.cityPrepositional}
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-white leading-[1.1] tracking-tight mb-4">
              {h1.replace("{city}", cityConfig.cityPrepositional).replace(" кондиционеров", "").trim()} <br/><span className="text-cyan-400">кондиционеров</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-lg font-medium opacity-90 mb-8 mt-4">
              {subtitle.replace("{city}", cityConfig.cityPrepositional)}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 relative z-10">
            <div className="bg-white/10 backdrop-blur border border-white/10 p-4 rounded-2xl min-w-[120px] flex-1">
              <div className="text-cyan-400 font-black text-2xl">от 1500 ₽</div>
              <div className="text-white/70 text-xs font-bold uppercase tracking-wide mt-1">Честные цены</div>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/10 p-4 rounded-2xl min-w-[120px] flex-1">
              <div className="text-white font-black text-2xl tracking-tight leading-none">
                <span className="text-cyan-400">64</span> мастера
              </div>
              <div className="text-white/70 text-xs font-bold uppercase tracking-wide mt-1">Свободны сейчас</div>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/10 p-4 rounded-2xl min-w-[120px] flex-1">
              <div className="text-white font-black text-2xl">12 мес</div>
              <div className="text-white/70 text-xs font-bold uppercase tracking-wide mt-1">Гарантия</div>
            </div>
          </div>

          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-[40%] h-full opacity-30 mix-blend-overlay pointer-events-none">
             <div className="absolute inset-0 bg-gradient-to-l from-blue-900 to-transparent"></div>
          </div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-cyan-500 rounded-full blur-[100px] opacity-20"></div>
        </motion.div>

        {/* Quick Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-4 bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-xl flex flex-col justify-between"
        >
          <div>
            <h2 className="text-2xl font-black text-blue-950 mb-2 leading-none">Рассчитать цену</h2>
            <p className="text-slate-500 text-sm font-medium mb-6">Перезвоним за 5 минут с точным расчётом</p>
            
            <div className="mt-4">
               <InlineForm serviceName={serviceContext} ctaText="Получить расчёт" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
