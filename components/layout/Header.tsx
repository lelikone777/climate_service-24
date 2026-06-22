"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cityConfig } from "@/config/cityConfig";
import { Phone, MessageCircle } from "lucide-react";
import { ymGoal } from "@/components/metrika/YandexMetrika";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-slate-200 px-4 md:px-8 flex items-center justify-between shrink-0 shadow-sm ${
        scrolled ? "bg-white/90 backdrop-blur-md h-16 md:h-20" : "bg-white/90 backdrop-blur-md h-20"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
             <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <div className="hidden sm:block">
            <div className="text-xl font-black tracking-tight text-blue-950 uppercase leading-none">{cityConfig.brandName}</div>
            <div className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mt-0.5">Профессиональный климат</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <Link href="/ustanovka-kondicionerov" className="hover:text-blue-600 transition-colors">Услуги</Link>
          <Link href="/ceny" className="hover:text-blue-600 transition-colors">Цены</Link>
          <Link href="/brands" className="hover:text-blue-600 transition-colors">Бренды</Link>
          <Link href="/#calculator" className="hover:text-blue-600 transition-colors">Калькулятор</Link>
          <Link href="/#reviews" className="hover:text-blue-600 transition-colors">Отзывы</Link>
          <Link href="/kontakty" className="hover:text-blue-600 transition-colors">Контакты</Link>
        </nav>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-6">
          <div className="text-right">
             <a 
              href={cityConfig.phoneHref}
              onClick={() => ymGoal("phone_click")}
              className="text-lg font-bold text-blue-950 hover:text-blue-600 transition-colors block"
             >
               {cityConfig.phone}
             </a>
             <div className="text-[11px] text-green-600 font-semibold flex items-center justify-end gap-1">
               <span className="w-2 h-2 bg-green-500 rounded-full"></span>
               Ежедневно 8:00–22:00
             </div>
          </div>
          
          <div className="hidden xl:block">
             <a
               href={cityConfig.telegramUrl}
               target="_blank"
               rel="noopener noreferrer"
               onClick={() => ymGoal("telegram_click")}
               className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center hover:bg-blue-100 transition-colors"
             >
               <MessageCircle className="w-5 h-5" />
             </a>
          </div>

          <button 
           onClick={() => {
              ymGoal("open_modal_form");
              window.dispatchEvent(new CustomEvent("openLeadModal", { detail: "Общая заявка" }));
           }}
           className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-orange-200 transition-all active:scale-95"
          >
            Вызвать мастера
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen((open) => !open)}
          className="lg:hidden p-2 text-slate-600 ml-auto sm:ml-0"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>
      {menuOpen ? (
        <nav className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl p-4 grid gap-1" aria-label="Мобильная навигация">
          <Link onClick={() => setMenuOpen(false)} href="/ustanovka-kondicionerov" className="p-3 rounded-xl hover:bg-slate-50 font-semibold">Услуги</Link>
          <Link onClick={() => setMenuOpen(false)} href="/ceny" className="p-3 rounded-xl hover:bg-slate-50 font-semibold">Цены</Link>
          <Link onClick={() => setMenuOpen(false)} href="/brands" className="p-3 rounded-xl hover:bg-slate-50 font-semibold">Бренды</Link>
          <Link onClick={() => setMenuOpen(false)} href="/#calculator" className="p-3 rounded-xl hover:bg-slate-50 font-semibold">Калькулятор</Link>
          <Link onClick={() => setMenuOpen(false)} href="/#reviews" className="p-3 rounded-xl hover:bg-slate-50 font-semibold">Отзывы</Link>
          <Link onClick={() => setMenuOpen(false)} href="/kontakty" className="p-3 rounded-xl hover:bg-slate-50 font-semibold">Контакты</Link>
        </nav>
      ) : null}
    </header>
  );
}
