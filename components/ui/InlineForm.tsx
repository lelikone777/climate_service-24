"use client";

import { useRef, useState, Suspense } from "react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useUtm } from "@/hooks/use-utm";
import { ymGoal } from "@/components/metrika/YandexMetrika";
import { cityConfig } from "@/config/cityConfig";
import { leadFormSchema, type LeadFormData } from "@/lib/lead";
import { PhoneInput } from "@/components/ui/PhoneInput";

type InlineFormProps = {
  serviceName: string;
  ctaText?: string;
  goalName?: string;
};

function InlineFormInternal({ serviceName, ctaText = "Отправить", goalName = "hero_form_submit" }: InlineFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const formStarted = useRef(false);
  const pathname = usePathname();
  const attribution = useUtm();

  const { control, register, handleSubmit, reset, formState: { errors } } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: { name: "", phone: "", website: "" },
  });

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          service: serviceName,
          pageUrl: window.location.href || pathname,
          city: cityConfig.cityName,
          ...attribution,
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) throw new Error(result.error || "Не удалось отправить заявку");

      setIsSuccess(true);
      ymGoal(goalName, { service: serviceName, lead_id: result.leadId });
      ymGoal("lead_success", { form: "inline", service: serviceName, lead_id: result.leadId });
      reset();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Не удалось отправить заявку";
      setSubmitError(message);
      ymGoal("lead_error", { form: "inline", service: serviceName });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStart = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    ymGoal("form_start", { form: "inline", service: serviceName });
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 rounded-2xl p-6 text-center border border-green-100 h-full flex flex-col justify-center" role="status">
        <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
        <p className="font-bold text-green-800 text-lg">Заявка принята</p>
        <p className="text-green-700 text-sm mt-1">Свяжемся с вами в ближайшее рабочее время.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, () => ymGoal("form_validation_error", { form: "inline" }))}
      onFocusCapture={handleStart}
      className="space-y-4"
      noValidate
    >
      <div>
        <label htmlFor={`name-${goalName}`} className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1 mb-1 block">
          Ваше имя <span className="normal-case font-normal">(необязательно)</span>
        </label>
        <input
          id={`name-${goalName}`}
          {...register("name")}
          placeholder="Иван"
          autoComplete="name"
          className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 font-semibold text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
      </div>
      <div>
        <label htmlFor={`phone-${goalName}`} className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1 mb-1 block">Телефон</label>
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneInput
              {...field}
              id={`phone-${goalName}`}
              placeholder="+7 (___) ___-__-__"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `phone-error-${goalName}` : undefined}
              className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 font-semibold text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          )}
        />
        {errors.phone ? <p id={`phone-error-${goalName}`} className="text-red-600 text-xs mt-1" role="alert">{errors.phone.message}</p> : null}
      </div>
      <input {...register("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {submitError ? (
        <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-800" role="alert">
          <div className="flex gap-2"><AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /><span>{submitError}</span></div>
          <a href={cityConfig.phoneHref} className="font-bold underline mt-1 inline-block">Позвонить {cityConfig.phone}</a>
        </div>
      ) : null}

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-14 bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white rounded-2xl font-black text-lg shadow-xl shadow-orange-200 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
        >
          {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Отправляем…</> : ctaText}
        </button>
        <p className="text-[10px] text-center text-slate-500 px-4 leading-relaxed mt-3">
          Нажимая кнопку, вы принимаете <Link href="/privacy" className="underline">условия обработки данных</Link>.
        </p>
      </div>
    </form>
  );
}

export function InlineForm(props: InlineFormProps) {
  return (
    <Suspense fallback={<div className="h-[200px] bg-slate-100 animate-pulse rounded-xl" />}>
      <InlineFormInternal {...props} />
    </Suspense>
  );
}
