"use client";

import { Check } from "lucide-react";

export function PricingSection() {
  const prices = [
    { name: "Диагностика", price: "0 ₽ (при ремонте)" },
    { name: "Чистка кондиционера", price: "от 2 500 ₽" },
    { name: "Заправка фреоном", price: "от 2 000 ₽" },
    { name: "Ремонт платы", price: "от 3 500 ₽" },
    { name: "Замена вентилятора", price: "от 3 000 ₽" },
    { name: "Устранение течи", price: "от 2 500 ₽" },
    { name: "Монтаж кондиционера", price: "от 8 000 ₽" },
    { name: "Демонтаж", price: "от 3 000 ₽" },
    { name: "Обслуживание (ТО)", price: "от 2 500 ₽" },
  ];

  return (
    <section className="py-20 bg-white" id="pricing">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mb-4">Наши цены</h2>
          <p className="text-slate-500">Точная стоимость зависит от модели, сложности работ и доступа к блоку. Мастер назовет цену после осмотра до начала работ.</p>
        </div>

        <div className="bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
          {prices.map((item, idx) => (
            <div key={idx} className={`flex items-center justify-between p-4 sm:p-6 \${idx !== prices.length - 1 ? 'border-b border-slate-200/60' : ''}`}>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-500 hidden sm:block shrink-0" />
                <span className="font-semibold text-slate-800">{item.name}</span>
              </div>
              <div className="font-display font-bold text-slate-900 whitespace-nowrap ml-4">
                {item.price}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 flex justify-center">
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent("openLeadModal", { detail: "Кнопка из блока Цен" }))}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-bold shadow-md transition-all active:scale-95"
            >
              Вызвать мастера для точной оценки
            </button>
        </div>
      </div>
    </section>
  );
}
