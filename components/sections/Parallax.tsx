"use client";

import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";
import Image from "next/image";

export function ParallaxSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} className="relative h-[60vh] min-h-[400px] overflow-hidden flex items-center justify-center">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[140%] -top-[20%]">
        <Image 
          src="https://picsum.photos/seed/interior/1920/1080" 
          alt="Прохлада дома" 
          fill 
          referrerPolicy="no-referrer"
          className="object-cover" 
        />
      </motion.div>
      <div className="absolute inset-0 bg-slate-900/60" />

      <div className="relative z-10 text-center px-4 max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-4">Прохлада дома уже сегодня</h2>
        <p className="text-lg md:text-xl text-slate-200 mb-8 font-medium">Установим, почистим или отремонтируем кондиционер без лишних переплат и грязи.</p>
        <button 
          onClick={() => window.dispatchEvent(new CustomEvent("openLeadModal", { detail: "Кнопка из параллакс блока" }))}
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-orange-500/20 transition-all hover:scale-105 active:scale-95"
        >
          Оставить заявку
        </button>
      </div>
    </section>
  );
}
