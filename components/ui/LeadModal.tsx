"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useUtm } from "@/hooks/use-utm";
import { ymGoal } from "@/components/metrika/YandexMetrika";
import { cityConfig } from "@/config/cityConfig";
import { leadFormSchema, type LeadFormData } from "@/lib/lead";
import { PhoneInput } from "@/components/ui/PhoneInput";

type LeadContext = {
  service: string;
  priceEstimate?: number;
  details?: Record<string, string | number | boolean>;
};

type OpenLeadDetail = string | LeadContext;

export function LeadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [context, setContext] = useState<LeadContext>({ service: "Общая заявка" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const formStarted = useRef(false);
  const pathname = usePathname();
  const attribution = useUtm();

  const { control, register, handleSubmit, reset, formState: { errors } } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: { name: "", phone: "", comment: "", website: "" },
  });

  useEffect(() => {
    const handleOpen = (event: CustomEvent<OpenLeadDetail>) => {
      const nextContext = typeof event.detail === "string"
        ? { service: event.detail || "Общая заявка" }
        : event.detail || { service: "Общая заявка" };

      setContext(nextContext);
      setIsSuccess(false);
      setSubmitError("");
      formStarted.current = false;
      reset();
      setIsOpen(true);
      ymGoal("form_open", { service: nextContext.service });
    };

    window.addEventListener("openLeadModal", handleOpen as EventListener);
    return () => window.removeEventListener("openLeadModal", handleOpen as EventListener);
  }, [reset]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting]);

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          ...context,
          pageUrl: window.location.href || pathname,
          city: cityConfig.cityName,
          ...attribution,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Не удалось отправить заявку");

      setIsSuccess(true);
      ymGoal("lead_form_submit", { service: context.service, lead_id: result.leadId });
      ymGoal("lead_success", { form: "modal", service: context.service, lead_id: result.leadId });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Не удалось отправить заявку");
      ymGoal("lead_error", { form: "modal", service: context.service });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStart = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    ymGoal("form_start", { form: "modal", service: context.service });
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => !isSubmitting && setIsOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
          >
            <button
              onClick={() => setIsOpen(false)}
              disabled={isSubmitting}
              aria-label="Закрыть форму"
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-700 p-1 bg-slate-100 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-7 sm:p-8">
              {isSuccess ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8" role="status">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 id="lead-modal-title" className="text-2xl font-bold text-slate-800 mb-2">Заявка принята</h3>
                  <p className="text-slate-600">Свяжемся с вами в ближайшее рабочее время.</p>
                  <button onClick={() => setIsOpen(false)} className="mt-6 text-blue-600 font-bold">Закрыть</button>
                </motion.div>
              ) : (
                <>
                  <div className="mb-6 pr-8">
                    <h3 id="lead-modal-title" className="text-2xl font-bold text-slate-900 leading-tight mb-2">Узнать стоимость и время выезда</h3>
                    <p className="text-slate-500 text-sm">
                      {context.service !== "Общая заявка" ? context.service : "Оставьте телефон — уточним задачу и предложим ближайшее время."}
                    </p>
                    {context.priceEstimate ? <p className="font-bold text-blue-700 mt-2">Предварительно: от {context.priceEstimate.toLocaleString("ru-RU")} ₽</p> : null}
                  </div>

                  <form
                    onSubmit={handleSubmit(onSubmit, () => ymGoal("form_validation_error", { form: "modal" }))}
                    onFocusCapture={handleStart}
                    className="space-y-4"
                    noValidate
                  >
                    <div>
                      <label htmlFor="modal-phone" className="sr-only">Телефон</label>
                      <Controller
                        name="phone"
                        control={control}
                        render={({ field }) => (
                          <PhoneInput
                            {...field}
                            id="modal-phone"
                            placeholder="+7 (___) ___-__-__"
                            autoFocus
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? "modal-phone-error" : undefined}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                          />
                        )}
                      />
                      {errors.phone ? <p id="modal-phone-error" className="text-red-600 text-xs mt-1 px-1" role="alert">{errors.phone.message}</p> : null}
                    </div>

                    <div>
                      <label htmlFor="modal-name" className="sr-only">Имя, необязательно</label>
                      <input id="modal-name" {...register("name")} placeholder="Имя (необязательно)" autoComplete="name" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500" />
                    </div>

                    <div>
                      <label htmlFor="modal-comment" className="sr-only">Комментарий</label>
                      <textarea id="modal-comment" {...register("comment")} placeholder="Кратко опишите задачу (необязательно)" rows={2} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 resize-none" />
                    </div>
                    <input {...register("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                    {submitError ? (
                      <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-800" role="alert">
                        <div className="flex gap-2"><AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /><span>{submitError}</span></div>
                        <a href={cityConfig.phoneHref} className="font-bold underline mt-1 inline-block">Позвонить {cityConfig.phone}</a>
                      </div>
                    ) : null}

                    <button type="submit" disabled={isSubmitting} className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-orange-500/30 transition-all flex items-center justify-center">
                      {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin mr-2" />Отправляем…</> : "Получить консультацию"}
                    </button>
                    <p className="text-[10px] text-center text-slate-500 mt-3 px-4">
                      Нажимая кнопку, вы принимаете <Link href="/privacy" className="underline">условия обработки данных</Link>.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
