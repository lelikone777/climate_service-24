import { ReactNode } from "react";

export interface ServicePageData {
  slug: string;
  title: string;
  h1: string;
  description: string;
  heroImage: string;
  heroSub: string;
  ctaText: string;
  isProblem?: boolean;
}

export const servicesPages: ServicePageData[] = [
  {
    slug: "ustanovka-kondicionerov",
    title: "Установка кондиционеров в {city} с гарантией до 12 месяцев",
    h1: "Установка кондиционеров в {city} с гарантией до 12 месяцев",
    description: "Профессиональная установка кондиционеров в {city} и МО. Срочный выезд мастера, честные цены, монтаж за 2 часа.",
    heroImage: "https://picsum.photos/seed/install/1920/1080",
    heroSub: "Подбор места, монтаж трассы, вакуумирование и запуск в день обращения.",
    ctaText: "Рассчитать стоимость установки"
  },
  {
    slug: "remont-kondicionerov",
    title: "Ремонт кондиционеров в {city} с выездом мастера сегодня",
    h1: "Ремонт кондиционеров в {city} с выездом мастера сегодня",
    description: "Срочный ремонт кондиционеров и сплит-систем в {city}. Устранение любых поломок: течёт, не холодит, шумит.",
    heroImage: "https://picsum.photos/seed/repair/1920/1080",
    heroSub: "Точная диагностика, ремонт плат, замена компрессора и устранение течи с гарантией.",
    ctaText: "Вызвать мастера на ремонт"
  },
  {
    slug: "chistka-kondicionerov",
    title: "Чистка кондиционеров в {city} с выездом на дом",
    h1: "Чистка кондиционеров в {city} с выездом на дом",
    description: "Комплексная чистка кондиционеров: мойка фильтров, антибактериальная обработка, удаление запаха и плесени.",
    heroImage: "https://picsum.photos/seed/clean/1920/1080",
    heroSub: "Устраним неприятный запах, пыль и грибок. Вернём свежесть в ваш дом.",
    ctaText: "Заказать чистку кондиционера"
  },
  {
    slug: "zapravka-kondicionerov",
    title: "Заправка кондиционеров фреоном в {city}",
    h1: "Заправка кондиционеров фреоном в {city}",
    description: "Проверка давления и дозаправка кондиционера фреоном в {city}. Если кондиционер слабо холодит — приедем сегодня.",
    heroImage: "https://picsum.photos/seed/freon/1920/1080",
    heroSub: "Точный поиск утечек, вакуумирование и заправка качественным хладагентом.",
    ctaText: "Проверить и заправить кондиционер"
  },
  {
    slug: "obsluzhivanie-kondicionerov",
    title: "Обслуживание кондиционеров в {city}",
    h1: "Обслуживание сплит-систем и кондиционеров в {city}",
    description: "Регулярное ТО кондиционеров для долгой службы. Профилактическая чистка, проверка давления, диагностика.",
    heroImage: "https://picsum.photos/seed/maintenance/1920/1080",
    heroSub: "Полный комплекс профилактических работ перед сезоном.",
    ctaText: "Заказать обслуживание"
  },
  {
    slug: "demontazh-kondicionerov",
    title: "Демонтаж кондиционеров в {city} — аккуратно и с сохранением фреона",
    h1: "Демонтаж кондиционеров в {city} — аккуратно и с сохранением фреона",
    description: "Профессиональный демонтаж сплит-систем перед ремонтом или переездом в {city}.",
    heroImage: "https://picsum.photos/seed/demontazh/1920/1080",
    heroSub: "Снятие блоков, закупорка трассы и сохранение фреона без потери качества.",
    ctaText: "Заказать демонтаж"
  },
  {
    slug: "diagnostika-kondicionerov",
    title: "Диагностика кондиционеров в {city}",
    h1: "Диагностика кондиционеров в {city}",
    description: "Выезд и диагностика кондиционера в {city}. Узнайте точную причину поломки.",
    heroImage: "https://picsum.photos/seed/diagnostic/1920/1080",
    heroSub: "Определим почему не холодит, шумит или течет кондиционер.",
    ctaText: "Вызвать диагноста"
  },
  {
    slug: "kondicioner-ne-ohlazhdaet",
    title: "Кондиционер не охлаждает — срочный ремонт в {city}",
    h1: "Кондиционер не охлаждает — устраним проблему сегодня",
    description: "Кондиционер дует тёплым или не холодит? Быстро найдём причину и починим в {city}.",
    heroImage: "https://picsum.photos/seed/nohold/1920/1080",
    heroSub: "Возможные причины: нехватка фреона, поломка компрессора, забитые фильтры.",
    ctaText: "Вызвать мастера",
    isProblem: true
  },
  {
    slug: "kondicioner-techet",
    title: "Кондиционер течёт — срочный ремонт в {city}",
    h1: "Кондиционер течёт (капает вода) — устраним течь в {city}",
    description: "Течёт вода из внутреннего блока кондиционера? Приедем и прочистим дренаж в {city} сегодня.",
    heroImage: "https://picsum.photos/seed/leak/1920/1080",
    heroSub: "Чистка дренажа, устранение засоров, ремонт помпы.",
    ctaText: "Устранить течь",
    isProblem: true
  },
  {
    slug: "kondicioner-shumit",
    title: "Кондиционер шумит или гудит — ремонт в {city}",
    h1: "Кондиционер сильно шумит — ремонт в {city}",
    description: "Кондиционер начал громко гудеть, трещать или вибрировать? Выявим причину шума в {city}.",
    heroImage: "https://picsum.photos/seed/noise/1920/1080",
    heroSub: "Ремонт вентилятора, замена подшипников или устранение вибраций.",
    ctaText: "Устранить шум",
    isProblem: true
  },
  {
    slug: "kondicioner-ne-vklyuchaetsya",
    title: "Кондиционер не включается — ремонт в {city}",
    h1: "Кондиционер не включается — быстрая диагностика и ремонт в {city}",
    description: "Сплит-система не реагирует на пульт или не включается? Ремонт плат управления в {city}.",
    heroImage: "https://picsum.photos/seed/noton/1920/1080",
    heroSub: "Восстановление плат, проверка питания и пультов управления.",
    ctaText: "Вызвать электронщика",
    isProblem: true
  }
];
