"use client";

import { useState } from "react";
import Image from "next/image";
import { X, PlayCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export function Gallery() {
  const images = [
    { src: "https://picsum.photos/seed/gal1/800/600", category: "Установка", title: "Монтаж сплит-системы Daikin", loc: "Москва, ЗАО" },
    { src: "https://picsum.photos/seed/gal2/800/600", category: "Чистка", title: "Комплексная чистка", loc: "Химки" },
    { src: "https://picsum.photos/seed/gal3/800/600", category: "Ремонт", title: "Замена компрессора", loc: "Москва, СЗАО" },
    { src: "https://picsum.photos/seed/gal4/800/600", category: "Заправка", title: "Заправка фреоном R410A", loc: "Одинцово" },
    { src: "https://picsum.photos/seed/gal5/800/600", category: "Установка", title: "Обустройство мульти-сплит", loc: "Москва, ЦАО" },
    { src: "https://picsum.photos/seed/gal6/800/600", category: "Чистка", title: "Антибактериальная обработка", loc: "Балашиха" },
  ];

  const categories = ["Все", "Установка", "Ремонт", "Чистка", "Заправка"];
  const [activeTab, setActiveTab] = useState("Все");
  const [selectedImg, setSelectedImg] = useState<any>(null);

  const filtered = activeTab === "Все" ? images : images.filter(img => img.category === activeTab);

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mb-4">Наши работы</h2>
          <p className="text-slate-500">Фотографии реальных выполненных заказов</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === cat ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={img.src} 
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
                onClick={() => setSelectedImg(img)}
              >
                <Image src={img.src} alt={img.title} fill referrerPolicy="no-referrer" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <PlayCircle className="w-10 h-10 text-white mb-2" />
                  <p className="text-sm text-blue-300 font-bold mb-1">{img.category}</p>
                  <h4 className="text-white font-bold text-lg">{img.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImg && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm"
              onClick={() => setSelectedImg(null)}
            />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row shadow-2xl"
            >
              <button onClick={() => setSelectedImg(null)} className="absolute top-4 right-4 z-10 bg-white/50 text-slate-900 p-2 rounded-full hover:bg-white">
                <X className="w-5 h-5"/>
              </button>
              <div className="md:w-2/3 relative aspect-video md:aspect-auto md:h-[500px]">
                <Image src={selectedImg.src} fill referrerPolicy="no-referrer" className="object-cover" alt="Full" />
              </div>
              <div className="md:w-1/3 p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-blue-600 font-bold text-sm mb-2">{selectedImg.category}</p>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{selectedImg.title}</h3>
                <div className="space-y-4 mb-8">
                  <div>
                    <p className="text-xs text-slate-400">Локация</p>
                    <p className="font-medium text-slate-800">{selectedImg.loc}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Срок</p>
                    <p className="font-medium text-slate-800">1 день</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setSelectedImg(null);
                    window.dispatchEvent(new CustomEvent("openLeadModal", { detail: `Хочу как тут: ${selectedImg.title}` }));
                  }}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Заказать так же
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
