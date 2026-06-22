import Link from "next/link";
import { ArrowRight, ShieldCheck, Wrench } from "lucide-react";
import { BrandLogo } from "@/components/brands/BrandLogo";
import { brands } from "@/config/brands";

function BrandRail({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="brand-rail-group" aria-hidden={duplicate || undefined}>
      {brands.map((brand) => (
        <Link
          key={`${duplicate ? "duplicate-" : ""}${brand.slug}`}
          href={`/brands/${brand.slug}`}
          tabIndex={duplicate ? -1 : undefined}
          className="brand-card group"
          aria-label={`Кондиционеры ${brand.name}: особенности и ремонт`}
        >
          <BrandLogo brand={brand} className="h-11 w-36 sm:h-12 sm:w-40" />
          <span className="mt-3 flex items-center gap-1 text-xs font-bold text-slate-400 transition-colors group-hover:text-blue-600">
            О бренде <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function BrandsSection() {
  return (
    <section id="brands" className="scroll-mt-20 overflow-hidden border-b border-slate-100 bg-white py-20" aria-labelledby="brands-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,2fr)]">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-blue-600">12 марок в одной мастерской</p>
            <h2 id="brands-title" className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">Работаем с популярными брендами</h2>
            <p className="mb-6 text-slate-600">Знаем особенности японских, корейских, китайских и европейских платформ. Нажмите на логотип — увидите сильные стороны бренда, нюансы ремонта и актуальную сервисную информацию.</p>
            <Link href="/brands" className="inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-800">
              Смотреть каталог брендов <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="min-w-0">
            <div className="brand-marquee" aria-label="Производители кондиционеров">
              <div className="brand-rail">
                <BrandRail />
                <BrandRail duplicate />
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-slate-400">Наведите курсор, чтобы остановить карусель</p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-4 rounded-2xl bg-slate-50 p-5">
            <span className="rounded-xl bg-blue-600 p-3 text-white"><Wrench className="h-5 w-5" /></span>
            <div><p className="font-black text-slate-900">Диагностика до ремонта</p><p className="mt-1 text-sm text-slate-600">Сначала определяем причину и согласуем смету, затем начинаем работы.</p></div>
          </div>
          <div className="flex items-start gap-4 rounded-2xl bg-slate-50 p-5">
            <span className="rounded-xl bg-emerald-500 p-3 text-white"><ShieldCheck className="h-5 w-5" /></span>
            <div><p className="font-black text-slate-900">Запчасти по точной модели</p><p className="mt-1 text-sm text-slate-600">Сверяем шильдик и ревизию — никаких замен «на глаз» только по названию бренда.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
