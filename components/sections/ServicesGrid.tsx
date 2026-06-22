"use client";

import Link from "next/link";
import { servicesPages } from "@/config/servicesPages";
import { cityConfig } from "@/config/cityConfig";

// Icon mapping based on service slug
const getServiceIcon = (slug: string) => {
  if (slug.includes('ustanovka')) return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>;
  if (slug.includes('chistka')) return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>;
  if (slug.includes('zapravka')) return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;
  return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>;
};

export function ServicesGrid() {
  const standardServices = servicesPages.filter(p => !p.isProblem);

  return (
    <section className="pb-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Urgent Service Block (Bento wide card) */}
        <div className="mb-4 bg-cyan-50 rounded-[2rem] border border-cyan-100 p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg lg:w-2/3 cursor-pointer hover:bg-cyan-100/50 transition-colors"
             onClick={() => window.dispatchEvent(new CustomEvent("openLeadModal", { detail: "Аварийный выезд" }))}
        >
          <div className="flex-1">
            <div className="bg-white w-fit px-3 py-1 rounded-full text-[10px] font-black text-cyan-600 uppercase tracking-widest mb-3 border border-cyan-100">Срочно</div>
            <h3 className="font-black text-2xl text-blue-950 mb-2">Не охлаждает или течёт?</h3>
            <p className="text-sm text-slate-600 font-medium">Аварийный выезд мастера для диагностики и ремонта любой сложности сегодня.</p>
          </div>
          <div className="flex-shrink-0 w-full md:w-32 h-32 bg-white rounded-3xl p-4 flex flex-col justify-center items-center text-center shadow-inner mt-4 md:mt-0">
            <div className="text-2xl font-black text-blue-900">0 ₽</div>
            <div className="text-[10px] font-bold text-slate-500 uppercase leading-tight mt-1">диагностика<br/>при ремонте</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {standardServices.map((service, idx) => {
            const isLarge = idx === 0 || idx === 3; // span large mostly
            const icon = getServiceIcon(service.slug);
            const styleColor = idx === 1 ? 'green' : idx === 2 ? 'orange' : 'blue';

            return (
              <Link 
                href={`/${service.slug}`}
                key={service.slug} 
                className={`group bg-white rounded-[2rem] border border-slate-200 p-6 flex flex-col shadow-lg hover:shadow-xl transition-all duration-300 ${isLarge ? 'lg:col-span-8' : 'lg:col-span-4'}`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                  styleColor === 'green' ? 'bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white' :
                  styleColor === 'orange' ? 'bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white' :
                  'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
                }`}>
                   {icon}
                </div>
                
                <h3 className="font-black text-xl text-blue-950 mb-2">{service.h1.split(" в ")[0]}</h3>
                <p className="text-sm text-slate-500 font-medium mb-6 flex-1">
                  {service.description.replace("{city}", cityConfig.cityPrepositional).substring(0, 100)}...
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                   <div className={`font-bold ${
                     styleColor === 'green' ? 'text-green-600' :
                     styleColor === 'orange' ? 'text-orange-600' :
                     'text-blue-600'
                   }`}>
                     узнать больше →
                   </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
