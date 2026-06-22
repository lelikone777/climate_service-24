"use client";

export function ParallaxSection() {
  return (
    <section className="relative min-h-[420px] overflow-hidden flex items-center justify-center bg-gradient-to-br from-blue-950 via-blue-800 to-cyan-700">
      <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute -bottom-40 -right-20 w-[32rem] h-[32rem] rounded-full bg-blue-300/20 blur-3xl" />
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />

      <div className="relative z-10 text-center px-4 max-w-3xl">
        <p className="text-cyan-200 font-bold uppercase tracking-widest text-sm mb-4">Выездной климатический сервис</p>
        <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-4">Комфорт без лишних переплат</h2>
        <p className="text-lg md:text-xl text-blue-100 mb-8 font-medium">Уточним задачу, заранее согласуем стоимость и оставим после работы порядок.</p>
        <button
          onClick={() => window.dispatchEvent(new CustomEvent("openLeadModal", { detail: "Кнопка из презентационного блока" }))}
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-orange-950/20 transition-all hover:scale-105 active:scale-95"
        >
          Узнать стоимость и время выезда
        </button>
      </div>
    </section>
  );
}
