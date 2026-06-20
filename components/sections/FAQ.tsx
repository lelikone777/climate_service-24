"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export function FAQ() {
  const faqs = [
    { q: "Сколько стоит выезд мастера?", a: "Выезд мастера в пределах МКАД — бесплатный при условии выполнения ремонта. При отказе от ремонта диагностика стоит от 500 до 1500 рублей в зависимости от сложности доступа." },
    { q: "Сколько длится установка кондиционера?", a: "Стандартный монтаж занимает от 2 до 3 часов. В случае сложных фасадов или необходимости прокладки длинной трассы время может увеличиться." },
    { q: "Что делать, если кондиционер течёт?", a: "Выключите его из розетки (не просто с пульта) во избежание короткого замыкания, и вызовите мастера. Обычно это связано с засорением дренажной системы." },
    { q: "Даёте ли вы гарантию?", a: "Да. На все виды работ и запчасти мы предоставляем официальную гарантию до 1 года. В случае повторной поломки по нашей вине — исправим бесплатно." },
    { q: "Можно ли оплатить переводом?", a: "Да, мы принимаем наличные, переводы на карту, а также работаем с юридическими лицами по безналичному расчету." },
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mb-4">Часто задаваемые вопросы</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
              >
                <span className="font-bold text-slate-900 pr-4">{faq.q}</span>
                {openIdx === idx ? <Minus className="w-5 h-5 text-blue-500 shrink-0" /> : <Plus className="w-5 h-5 text-slate-400 shrink-0" />}
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: "auto", opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <div className="px-6 pb-5 text-slate-600">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
