"use client";

import { MapPin } from "lucide-react";
import { cityConfig } from "@/config/cityConfig";

export function MapSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-display font-black text-slate-900 mb-6 leading-tight">Мастер рядом с вами</h2>
            <p className="text-slate-600 mb-8 max-w-sm">
              Выезжаем по {cityConfig.regionName} ежедневно. У каждого мастера с собой необходимый комплект инструментов и запчастей для ремонта за 1 визит.
            </p>
            
            <div className="flex items-start gap-4 mb-8">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-bold text-slate-900 mb-1">{cityConfig.addressLabel}</p>
                <div className="flex flex-wrap gap-1 text-slate-500 text-sm">
                  {cityConfig.serviceAreas.slice(0, 5).map(area => <span key={area}>{area}, </span>)}
                  <span>и другие.</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => window.dispatchEvent(new CustomEvent("openLeadModal", { detail: "Вызов мастера (Карта)" }))}
              className="bg-slate-900 hover:bg-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-colors w-full sm:w-auto"
            >
              Вызвать мастера
            </button>
          </div>

          <div className="lg:w-2/3 w-full aspect-video lg:aspect-[16/9] bg-slate-100 rounded-3xl overflow-hidden relative border border-slate-200">
            {/* Yandex Map Placeholder (Can be replaced with actual <iframe> or API component) */}
            <div className="absolute inset-0 bg-blue-50 flex flex-col items-center justify-center text-center p-6">
              <MapPin className="w-12 h-12 text-blue-300 mb-4 animate-bounce" />
              <p className="text-blue-900/60 font-bold text-xl mb-2">Зона обслуживания: {cityConfig.cityName} и МО</p>
              <p className="text-blue-900/40 text-sm max-w-sm">Здесь можно подключить API Яндекс.Карт для отображения интерактивной карты с радиусом выезда.</p>
              {/* Note: In production, insert Yandex Maps iframe or API here */}
              <iframe 
                src="https://yandex.ru/map-widget/v1/?um=constructor%3A3b8eecba8e93240e4cb490adfc1db3f0ed0e2d19f5e1ad3cb8ea2bc0898ee3e8&source=constructor" 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                className="absolute inset-0 w-full h-full opacity-70"
                style={{ mixBlendMode: 'multiply' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
