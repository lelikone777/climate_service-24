export const cityConfig = {
  cityName: "Москва",
  regionName: "Московская область",
  cityPrepositional: "Москве",
  phone: process.env.NEXT_PUBLIC_PHONE || "+7 (495) 000-00-00",
  phoneHref: `tel:${(process.env.NEXT_PUBLIC_PHONE || "+7 (495) 000-00-00").replace(/[^+\d]/g, "")}`,
  telegramUrl: process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/climate_service24",
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/74950000000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@example.com",
  legalName: process.env.NEXT_PUBLIC_LEGAL_NAME || "Климат Сервис 24",
  workingHours: "Ежедневно с 8:00 до 22:00",
  serviceAreas: [
    "ЦАО", "САО", "СВАО", "ВАО", "ЮВАО", "ЮАО", "ЮЗАО", "ЗАО", "СЗАО"
  ],
  citiesMO: [
    "Балашиха", "Химки", "Мытищи", "Люберцы", "Одинцово", 
    "Красногорск", "Реутов", "Королёв", "Подольск", "Домодедово"
  ],
  mapCenter: [55.751244, 37.618423] as [number, number],
  officePoint: [55.751244, 37.618423] as [number, number],
  addressLabel: "Выезд по Москве и Московской области",
  brandName: "Климат Сервис 24"
};
