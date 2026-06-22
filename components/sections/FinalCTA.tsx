"use client";

import { InlineForm } from "@/components/ui/InlineForm";
import { cityConfig } from "@/config/cityConfig";
import { MessageCircle } from "lucide-react";
import { ymGoal } from "@/components/metrika/YandexMetrika";

export function FinalCTA() {
  return (
    <section className="py-20 bg-slate-900 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-orange-500/10 blur-[100px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 lg:p-16 backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-6 leading-tight">
                Оставьте заявку сейчас — <span className="text-blue-400">мастер приедет сегодня</span>
              </h2>
              <p className="text-lg text-slate-300 mb-8 max-w-xl">
                Уточним задачу, подскажем предварительную стоимость и согласуем удобное время выезда.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <a href={cityConfig.phoneHref} onClick={() => ymGoal("phone_click", { placement: "final_cta" })} className="text-3xl font-display font-bold text-white hover:text-blue-400 transition-colors">
                  {cityConfig.phone}
                </a>
                <a 
                  href={cityConfig.telegramUrl} 
                  target="_blank" rel="noreferrer"
                  onClick={() => ymGoal("telegram_click", { placement: "final_cta" })}
                  className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-full font-medium transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  Написать в Telegram
                </a>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl relative">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Узнать стоимость и время выезда</h3>
              <InlineForm serviceName="Финальная форма (Подвал)" ctaText="Вызвать мастера" goalName="final_form_submit" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
