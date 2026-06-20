"use client";

import { useState } from "react";
import { Calculator as CalcIcon, Send } from "lucide-react";
import { ymGoal } from "@/components/metrika/YandexMetrika";

export function CalculatorSection() {
  const [service, setService] = useState("repair");
  const [acType, setAcType] = useState("wall");
  const [area, setArea] = useState("20");
  const [count, setCount] = useState(1);

  // Simple pricing logic
  let basePrice = 0;
  if (service === "install") basePrice = 8000;
  if (service === "repair") basePrice = 2500;
  if (service === "clean") basePrice = 2500;
  if (service === "freon") basePrice = 2000;
  if (service === "maintenance") basePrice = 2500;
  if (service === "demontazh") basePrice = 3000;

  if (acType === "multi") basePrice *= 1.5;
  if (acType === "cassette" || acType === "channel") basePrice *= 2;

  if (area === "35") basePrice += 1000;
  if (area === "50") basePrice += 2000;
  if (area === "100") basePrice += 4000;

  const totalEstimate = basePrice * count;

  const handleSend = () => {
    ymGoal("calculator_submit");
    const detailMsg = `Расчет из калькулятора. Услуга: ${service}, Тип: ${acType}, Площадь: ${area}, Количество: ${count}, Примерная стоимость: ${totalEstimate} руб.`;
    window.dispatchEvent(new CustomEvent("openLeadModal", { detail: detailMsg }));
  };

  return (
    <section id="calculator" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 sm:p-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
              <CalcIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">Рассчитайте стоимость</h2>
              <p className="text-slate-500">Узнайте примерную цену за 1 минуту</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Service Type */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700">Тип услуги</label>
              <select 
                value={service} onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              >
                <option value="install">Установка / Монтаж</option>
                <option value="repair">Ремонт</option>
                <option value="clean">Чистка</option>
                <option value="freon">Заправка фреоном</option>
                <option value="maintenance">Обслуживание</option>
                <option value="demontazh">Демонтаж</option>
              </select>
            </div>

            {/* AC Type */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700">Тип кондиционера</label>
              <select 
                value={acType} onChange={(e) => setAcType(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              >
                <option value="wall">Настенная сплит-система</option>
                <option value="multi">Мульти-сплит (несколько внутренних)</option>
                <option value="cassette">Кассетный</option>
                <option value="channel">Канальный</option>
              </select>
            </div>

            {/* Area */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700">Площадь помещения</label>
              <select 
                value={area} onChange={(e) => setArea(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              >
                <option value="20">до 20 м² (Модели 07)</option>
                <option value="35">до 35 м² (Модели 09-12)</option>
                <option value="50">до 50 м² (Модели 18)</option>
                <option value="100">более 50 м² (Модели 24+)</option>
              </select>
            </div>

            {/* Count */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700">Количество кондиционеров</label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" min="1" max="10" 
                  value={count} onChange={(e) => setCount(parseInt(e.target.value))}
                  className="w-full accent-blue-500"
                />
                <span className="w-8 text-center font-bold text-slate-700 bg-slate-100 py-1 rounded-md">{count}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-white shadow-lg shadow-blue-500/20">
             <div>
               <p className="text-blue-100 text-sm font-medium mb-1">Примерная стоимость:</p>
               <div className="flex items-baseline gap-2">
                 <span className="text-4xl font-display font-black">от {totalEstimate.toLocaleString('ru-RU')}</span>
                 <span className="text-xl">₽</span>
               </div>
             </div>
             
             <button 
               onClick={handleSend}
               className="w-full sm:w-auto bg-white text-blue-600 hover:bg-slate-50 px-8 py-4 rounded-xl font-bold shadow-md transition-all flex items-center justify-center gap-2"
             >
               Отправить заявку
               <Send className="w-4 h-4" />
             </button>
          </div>
          <p className="text-center text-xs text-slate-400 mt-4">Итоговая стоимость зависит от сложности монтажа, длины трассы и точной модели техники. Окончательную цену назовет мастер после осмотра.</p>
        </div>
      </div>
    </section>
  );
}
