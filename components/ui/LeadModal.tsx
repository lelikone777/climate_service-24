"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X, Loader2, CheckCircle2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { useUtm } from "@/hooks/use-utm";
import { ymGoal } from "@/components/metrika/YandexMetrika";

const formSchema = z.object({
  name: z.string().min(2, "Введите ваше имя"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  comment: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function LeadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceContext, setServiceContext] = useState("Общая заявка");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const pathname = usePathname();
  const utmData = useUtm();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema)
  });

  useEffect(() => {
    const handleOpen = (e: CustomEvent<string>) => {
      setServiceContext(e.detail || "Общая заявка");
      setIsSuccess(false);
      reset();
      setIsOpen(true);
    };

    window.addEventListener("openLeadModal", handleOpen as EventListener);
    return () => window.removeEventListener("openLeadModal", handleOpen as EventListener);
  }, [reset]);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          service: serviceContext,
          pageUrl: pathname,
          ...utmData
        })
      });

      if (res.ok) {
        setIsSuccess(true);
        ymGoal("lead_form_submit");
        setTimeout(() => {
          setIsOpen(false);
        }, 3000);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => !isSubmitting && setIsOpen(false)}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 bg-slate-100 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-center py-8"
                >
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">Заявка отправлена</h3>
                  <p className="text-slate-600">Мастер свяжется с вами в течение 5 минут для консультации.</p>
                </motion.div>
              ) : (
                <>
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-slate-900 leading-tight mb-2">
                       Оставьте заявку
                    </h3>
                    <p className="text-slate-500 text-sm">
                      {serviceContext !== "Общая заявка" ? `Услуга: ${serviceContext}` : "Оставьте ваши контакты, и мы перезвоним в течение 5 минут."}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <input 
                        {...register("name")}
                        placeholder="Ваше имя"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1 px-1">{errors.name.message}</p>}
                    </div>
                    
                    <div>
                      <input 
                        {...register("phone")}
                        placeholder="Телефон"
                        type="tel"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1 px-1">{errors.phone.message}</p>}
                    </div>

                    <div>
                      <textarea 
                        {...register("comment")}
                        placeholder="Комментарий (какая проблема?)"
                        rows={3}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-orange-500/30 transition-all flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0"
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Вызвать мастера"}
                    </button>
                    <p className="text-[10px] text-center text-slate-400 mt-3 px-4">
                      Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
