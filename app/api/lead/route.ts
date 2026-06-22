import { NextResponse } from "next/server";
import { formatRussianPhone, leadPayloadSchema, normalizeRussianPhone, type LeadPayload } from "@/lib/lead";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const requestBuckets = new Map<string, number[]>();

function escapeHtml(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (requestBuckets.get(key) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    requestBuckets.set(key, recent);
    return true;
  }

  recent.push(now);
  requestBuckets.set(key, recent);
  return false;
}

function formatTelegramMessage(lead: LeadPayload, leadId: string) {
  let message = `🆕 <b>Новая заявка с сайта</b>\n`;
  message += `🆔 <b>ID:</b> ${escapeHtml(leadId)}\n\n`;
  message += `📍 <b>Город:</b> ${escapeHtml(lead.city || "Не указан")}\n`;
  message += `📄 <b>Страница:</b> ${escapeHtml(lead.pageUrl || "Не указана")}\n`;
  message += `🔧 <b>Услуга:</b> ${escapeHtml(lead.service || "Не указана")}\n`;
  message += `👤 <b>Имя:</b> ${escapeHtml(lead.name || "Не указано")}\n`;
  message += `📞 <b>Телефон:</b> ${escapeHtml(lead.phone)}\n`;

  if (lead.priceEstimate) {
    message += `💰 <b>Расчёт:</b> ${escapeHtml(lead.priceEstimate.toString())} ₽\n`;
  }
  if (lead.comment) message += `📝 <b>Комментарий:</b> ${escapeHtml(lead.comment)}\n`;
  if (lead.details) {
    message += `⚙️ <b>Параметры:</b> ${escapeHtml(JSON.stringify(lead.details))}\n`;
  }
  if (lead.utm || lead.yclid || lead.clientId) {
    message += `\n📊 <b>Атрибуция:</b>\n`;
    if (lead.utm) {
      for (const [key, value] of Object.entries(lead.utm)) {
        message += `${escapeHtml(key)}: ${escapeHtml(value)}\n`;
      }
    }
    if (lead.yclid) message += `yclid: ${escapeHtml(lead.yclid)}\n`;
    if (lead.clientId) message += `clientId: ${escapeHtml(lead.clientId)}\n`;
  }
  message += `\n⏰ <b>Время:</b> ${new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow" })}`;
  return message;
}

async function sendTelegram(lead: LeadPayload, leadId: string) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return { channel: "telegram", configured: false, ok: false };

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: formatTelegramMessage(lead, leadId), parse_mode: "HTML" }),
    signal: AbortSignal.timeout(8000),
  });

  return { channel: "telegram", configured: true, ok: response.ok };
}

async function sendWebhook(lead: LeadPayload, leadId: string) {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) return { channel: "webhook", configured: false, ok: false };

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEAD_WEBHOOK_SECRET
        ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` }
        : {}),
    },
    body: JSON.stringify({ id: leadId, createdAt: new Date().toISOString(), ...lead }),
    signal: AbortSignal.timeout(8000),
  });

  return { channel: "webhook", configured: true, ok: response.ok };
}

export async function POST(req: Request) {
  try {
    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > 50_000) {
      return NextResponse.json({ success: false, error: "Слишком большой запрос" }, { status: 413 });
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Слишком много попыток. Позвоните нам или повторите позже." },
        { status: 429 },
      );
    }

    const parsed = leadPayloadSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Проверьте номер телефона и заполненные поля" },
        { status: 400 },
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ success: true });
    }

    const normalizedPhone = normalizeRussianPhone(parsed.data.phone);
    const lead = {
      ...parsed.data,
      phone: formatRussianPhone(normalizedPhone || parsed.data.phone),
    };
    const leadId = crypto.randomUUID();
    const deliveries = await Promise.allSettled([
      sendWebhook(lead, leadId),
      sendTelegram(lead, leadId),
    ]);
    const results = deliveries
      .filter((result): result is PromiseFulfilledResult<Awaited<ReturnType<typeof sendTelegram>>> => result.status === "fulfilled")
      .map((result) => result.value);
    const configured = results.some((result) => result.configured);
    const delivered = results.some((result) => result.ok);

    if (!configured) {
      console.error("Lead delivery is not configured");
      return NextResponse.json(
        { success: false, error: "Онлайн-заявки временно недоступны. Позвоните нам." },
        { status: 503 },
      );
    }

    if (!delivered) {
      console.error("Lead delivery failed", { leadId, channels: results.map((item) => item.channel) });
      return NextResponse.json(
        { success: false, error: "Не удалось отправить заявку. Позвоните нам или повторите позже." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true, leadId });
  } catch (error) {
    console.error("Error processing lead", error instanceof Error ? error.message : "unknown");
    return NextResponse.json(
      { success: false, error: "Не удалось отправить заявку. Позвоните нам или повторите позже." },
      { status: 500 },
    );
  }
}
