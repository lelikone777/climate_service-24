import { NextResponse } from "next/server";

function escapeHtml(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, service, comment, pageUrl, utm, yclid, city, priceEstimate } = body;

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    // Formatting message in HTML format
    let message = `🆕 <b>Новая заявка с сайта</b>\n\n`;
    message += `📍 <b>Город:</b> ${escapeHtml(city || "Не указан")}\n`;
    message += `📄 <b>Страница:</b> ${escapeHtml(pageUrl || "Не указана")}\n`;
    message += `🔧 <b>Услуга:</b> ${escapeHtml(service || "Не указана")}\n`;
    message += `👤 <b>Имя:</b> ${escapeHtml(name || "Не указано")}\n`;
    message += `📞 <b>Телефон:</b> ${escapeHtml(phone || "Не указан")}\n`;
    
    if (priceEstimate) {
      message += `💰 <b>Стоимость по калькулятору:</b> ${escapeHtml(priceEstimate.toString())} ₽\n`;
    }
    
    if (comment) {
      message += `📝 <b>Комментарий:</b> ${escapeHtml(comment)}\n`;
    }
    
    if (utm || yclid) {
      message += `\n📊 <b>Аналитика:</b>\n`;
      if (utm?.source) message += `UTM source: ${escapeHtml(utm.source)}\n`;
      if (utm?.medium) message += `UTM medium: ${escapeHtml(utm.medium)}\n`;
      if (utm?.campaign) message += `UTM campaign: ${escapeHtml(utm.campaign)}\n`;
      if (utm?.content) message += `UTM content: ${escapeHtml(utm.content)}\n`;
      if (utm?.term) message += `UTM term: ${escapeHtml(utm.term)}\n`;
      if (yclid) message += `yclid: ${escapeHtml(yclid)}\n`;
    }

    message += `\n⏰ <b>Время:</b> ${new Date().toLocaleString("ru-RU")}`;

    if (!botToken || !chatId) {
      console.log("Telegram Bot token or Chat ID is missing. Logging lead safely:");
      console.log(message);
      return NextResponse.json({ success: true, message: "Logged to console" });
    }

    const teleramRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    });

    if (!teleramRes.ok) {
      const tgError = await teleramRes.text();
      console.error("Telegram error:", tgError);
      return NextResponse.json({ success: false, error: "Telegram API failed" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error processing lead:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
