"use client";

import Image from "next/image";

export function BrandsSection() {
  const brands = [
    "Daikin", "Mitsubishi", "LG", "Samsung", "Ballu", 
    "Haier", "Electrolux", "Hisense", "Toshiba", "Gree", 
    "Royal Clima", "Lessar"
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/3">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Работаем с любыми брендами</h2>
          <p className="text-slate-600 mb-6">Знаем особенности каждой марки: от бюджетных китайских до премиальных японских сплит-систем.</p>
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-slate-100">
             <Image src="https://picsum.photos/seed/master_brands/800/600" alt="Мастер" fill referrerPolicy="no-referrer" className="object-cover" />
          </div>
        </div>
        
        <div className="lg:w-2/3">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {brands.map(brand => (
              <div key={brand} className="bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 rounded-xl py-4 flex items-center justify-center transition-colors">
                <span className="font-display font-bold text-slate-800 text-lg tracking-tight select-none">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
