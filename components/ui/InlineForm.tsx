"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { useState, Suspense } from "react";
import { usePathname } from "next/navigation";
import { useUtm } from "@/hooks/use-utm";
import { ymGoal } from "@/components/metrika/YandexMetrika";

const formSchema = z.object({
  name: z.string().min(2, "Имя"),
  phone: z.string().min(10, "Телефон"),
});

function InlineFormInternal({ serviceName, ctaText = "Отправить", goalName = "hero_form_submit" }: { serviceName: string, ctaText?: string, goalName?: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const pathname = usePathname();
  const utmData = useUtm();

  const { register, handleSubmit, reset } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          service: serviceName,
          pageUrl: pathname,
          ...utmData
        })
      });
      if (res.ok) {
        setIsSuccess(true);
        ymGoal(goalName);
        reset();
      }
    } catch (e) {}
    setIsSubmitting(false);
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 rounded-2xl p-6 text-center border border-green-100 h-full flex flex-col justify-center">
        <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
        <p className="font-bold text-green-800 text-lg">Заявка отправлена!</p>
        <p className="text-green-600 text-sm mt-1">Ожидайте звонка мастера в течение 5 минут.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1 block">Ваше имя</label>
        <input 
          {...register("name")}
          placeholder="Иван Иванов"
          className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 font-semibold text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
      </div>
      <div>
        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1 block">Ваш телефон</label>
        <input 
          {...register("phone")}
          placeholder="+7 (___) ___-__-__"
          type="tel"
          className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 font-semibold text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
      </div>
      <div className="pt-2">
        <button 
          type="submit" disabled={isSubmitting}
          className="w-full h-14 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-orange-200 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
        >
          {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : ctaText}
          {!isSubmitting && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>}
        </button>
        <p className="text-[10px] text-center text-slate-400 px-4 leading-relaxed mt-3">
          Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
        </p>
      </div>
    </form>
  );
}

export function InlineForm({ serviceName, ctaText = "Отправить", goalName = "hero_form_submit" }: { serviceName: string, ctaText?: string, goalName?: string }) {
    return (
        <Suspense fallback={<div className="h-[200px] bg-slate-100 animate-pulse rounded-xl" />}>
            <InlineFormInternal serviceName={serviceName} ctaText={ctaText} goalName={goalName} />
        </Suspense>
    );
}
