"use client";

import { Star } from "lucide-react";

export function Reviews() {
  const reviews = [
    { name: "Анна", loc: "Москва, ЦАО", text: "Мастер приехал вовремя! Кондиционер тек прямо на обои. Всё прочистили, грязи не оставили." },
    { name: "Игорь", loc: "Химки", text: "Вызывал на чистку двух сплит-систем перед сезоном. Запах сырости ушёл полностью. Цена — как договорились заранее." },
    { name: "Сергей", loc: "Одинцово", text: "Кондиционер перестал холодить. Нашли утечку и заправили, теперь снова работает нормально." },
  ];

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mb-4">Отзывы клиентов</h2>
          <div className="flex items-center justify-center gap-1 text-orange-400">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-current" />)}
          </div>
          <p className="text-slate-500 font-medium mt-4">Что клиенты отмечают после обращения</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-slate-50 border border-slate-100 rounded-3xl p-8 hover:shadow-xl transition-shadow relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-black text-xl" aria-hidden="true">{r.name[0]}</div>
                <div>
                  <h4 className="font-bold text-slate-900">{r.name}</h4>
                  <p className="text-xs text-slate-500">{r.loc}</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed relative z-10">&quot;{r.text}&quot;</p>
              <div className="absolute top-6 right-6 text-6xl text-slate-200 font-serif leading-none opacity-50 select-none">&quot;</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
