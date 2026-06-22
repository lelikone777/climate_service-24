import { Metadata } from "next";
import { cityConfig } from "@/config/cityConfig";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { InlineForm } from "@/components/ui/InlineForm";
import { TrackedLink } from "@/components/ui/TrackedLink";

export const metadata: Metadata = {
  title: `Контакты сервиса ${cityConfig.brandName} в ${cityConfig.cityPrepositional}`,
  description: `Свяжитесь с нами для вызова мастера или консультации. Телефон, Telegram, WhatsApp и адрес в ${cityConfig.regionName}.`,
  alternates: { canonical: "/kontakty" },
};

export default function ContactsPage() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-6">
            Контакты
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Оставьте заявку онлайн или свяжитесь с нами любым удобным способом. Ответим в рабочее время.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="p-8 sm:p-12 lg:p-16">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-8">Свяжитесь с нами</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium mb-1">Телефон для связи</p>
                  <TrackedLink href={cityConfig.phoneHref} goal="phone_click" goalParams={{ placement: "contacts" }} className="text-2xl font-bold text-slate-900 hover:text-blue-600 transition-colors">
                    {cityConfig.phone}
                  </TrackedLink>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium mb-1">Мессенджеры</p>
                  <div className="flex gap-4">
                    <TrackedLink href={cityConfig.telegramUrl} goal="telegram_click" goalParams={{ placement: "contacts" }} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-700 font-bold">Telegram</TrackedLink>
                    <TrackedLink href={cityConfig.whatsappUrl} goal="whatsapp_click" goalParams={{ placement: "contacts" }} target="_blank" rel="noreferrer" className="text-green-500 hover:text-green-700 font-bold">WhatsApp</TrackedLink>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium mb-1">График работы</p>
                  <p className="text-lg font-bold text-slate-900">{cityConfig.workingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium mb-1">Зона выезда</p>
                  <p className="text-lg font-bold text-slate-900">{cityConfig.addressLabel}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-white mb-2">Оставить заявку</h3>
            <p className="text-slate-400 mb-8 max-w-sm">Заполните форму, и наш мастер свяжется с вами для уточнения деталей.</p>
            <div className="bg-slate-800 p-6 rounded-2xl">
              <InlineForm serviceName="Форма на странице Контакты" ctaText="Перезвоните мне" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
