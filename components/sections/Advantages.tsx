"use client";

import { CheckCircle2 } from "lucide-react";

export function AdvantagesSection() {
  const items = [
    "Прозрачные цены",
    "Без скрытых платежей",
    "Гарантия до 12 месяцев",
    "Мастера с опытом от 5 лет",
    "Работаем каждый день",
    "Выезд по Москве и МО",
    "Реальные фото работ",
    "Оплата после работы"
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mb-4">Почему выбирают нас</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
              <p className="font-bold text-slate-800">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
