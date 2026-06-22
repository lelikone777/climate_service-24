"use client";

import Link from "next/link";
import { cityConfig } from "@/config/cityConfig";
import { servicesPages } from "@/config/servicesPages";
import { ymGoal } from "@/components/metrika/YandexMetrika";

export function Footer() {
  return (
    <footer className="bg-slate-900 justify-end pt-16 pb-24 md:pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex flex-col gap-1 mb-6">
               <span className="font-display font-bold text-2xl text-white leading-none">
                {cityConfig.brandName}
              </span>
              <span className="text-sm text-slate-400">Климатический сервис</span>
            </Link>
            <p className="text-slate-400 text-sm mb-6">
              Решаем любые проблемы с климатической техникой в {cityConfig.cityPrepositional} и области. Быстро, качественно и с гарантией.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Услуги</h4>
            <ul className="space-y-3">
              {servicesPages.filter(p => !p.isProblem).map(page => (
                <li key={page.slug}>
                  <Link href={`/${page.slug}`} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {page.h1.split(" в ")[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Решение проблем</h4>
            <ul className="space-y-3">
              {servicesPages.filter(p => p.isProblem).map(page => (
                <li key={page.slug}>
                  <Link href={`/${page.slug}`} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {page.h1.split(" — ")[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Контакты</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link href="/brands" className="hover:text-white transition-colors">Бренды кондиционеров</Link></li>
              <li>
                <a href={cityConfig.phoneHref} onClick={() => ymGoal("phone_click", { placement: "footer" })} className="hover:text-white transition-colors block text-lg font-bold text-white mb-1">
                  {cityConfig.phone}
                </a>
                <span className="text-xs">{cityConfig.workingHours}</span>
              </li>
              <li>
                <a href={cityConfig.telegramUrl} onClick={() => ymGoal("telegram_click", { placement: "footer" })} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  Telegram
                </a>
              </li>
              <li><a href={cityConfig.whatsappUrl} onClick={() => ymGoal("whatsapp_click", { placement: "footer" })} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">WhatsApp</a></li>
              <li>{cityConfig.addressLabel}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {cityConfig.brandName}. Все права защищены.</p>
          <div className="flex gap-4">
             <Link href="/privacy" className="hover:text-slate-300 transition-colors">Политика конфиденциальности</Link>
             <Link href="/terms" className="hover:text-slate-300 transition-colors">Пользовательское соглашение</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
