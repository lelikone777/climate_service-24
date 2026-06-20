"use client";

import { AlertCircle, Droplets, Volume2, ThermometerSun, Zap, ArrowRight } from "lucide-react";

export function UrgencySection() {
  const issues = [
    { icon: ThermometerSun, title: "Не холодит", desc: "Дует тёплым или слабо охлаждает" },
    { icon: Droplets, title: "Течёт", desc: "Капает вода из внутреннего блока" },
    { icon: Volume2, title: "Шумит", desc: "Громко гудит или трещит при работе" },
    { icon: AlertCircle, title: "Ошибка", desc: "Мигают лампочки, код на дисплее" },
    { icon: Zap, title: "Не включается", desc: "Не реагирует на пульт управления" },
  ];

  return (
    <section className="py-12 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Кондиционер сломался? <span className="text-blue-400">Приедем сегодня</span></h2>
            <p className="text-slate-400">Решаем любые проблемы за 1 визит. Запчасти с собой.</p>
          </div>
          <button 
             onClick={() => window.dispatchEvent(new CustomEvent("openLeadModal", { detail: "Срочный вызов (Блок срочности)" }))}
             className="shrink-0 inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            Срочный вызов мастера
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {issues.map((issue, idx) => (
            <div key={idx} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5 hover:bg-slate-800 transition-colors cursor-pointer"
              onClick={() => window.dispatchEvent(new CustomEvent("openLeadModal", { detail: `Проблема: \${issue.title}` }))}
            >
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                <issue.icon className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-white font-bold mb-1">{issue.title}</h3>
              <p className="text-xs text-slate-400 leading-tight">{issue.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
