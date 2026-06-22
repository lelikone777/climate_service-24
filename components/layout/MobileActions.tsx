"use client";

import { Phone, MessageCircle, Wrench } from "lucide-react";
import { cityConfig } from "@/config/cityConfig";
import { ymGoal } from "@/components/metrika/YandexMetrika";

export function MobileActions() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-2 z-50 flex items-center justify-between gap-2 safe-area-bottom shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <a 
        onClick={() => ymGoal("phone_click")}
        href={cityConfig.phoneHref}
        className="flex-1 flex flex-col items-center justify-center py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
      >
        <Phone className="w-5 h-5 mb-1" />
        <span className="text-[10px] font-medium">Позвонить</span>
      </a>

      <a
        onClick={() => ymGoal("whatsapp_click")}
        href={cityConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
      >
        <MessageCircle className="w-5 h-5 mb-1" />
        <span className="text-[10px] font-medium">WhatsApp</span>
      </a>
      
      <a
        onClick={() => ymGoal("telegram_click")} 
        href={cityConfig.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center py-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
      >
        <MessageCircle className="w-5 h-5 mb-1" />
        <span className="text-[10px] font-medium">Telegram</span>
      </a>

      <button
        onClick={() => {
          ymGoal("open_modal_form");
          window.dispatchEvent(new CustomEvent("openLeadModal", { detail: "Кнопка в панели на телефоне" }));
        }}
        className="flex-[1.7] flex flex-col items-center justify-center py-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-lg shadow-md shadow-orange-500/20 active:scale-95 transition-transform"
      >
        <Wrench className="w-5 h-5 mb-1" />
        <span className="text-[11px] font-bold tracking-wide uppercase">Вызвать мастера</span>
      </button>
    </div>
  );
}
