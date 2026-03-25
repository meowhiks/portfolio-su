export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    res.status(500).json({
      ok: false,
      error: "Server env is not configured (TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID).",
    });
    return;
  }

  const { name = "", email = "", message = "", source = "portfolio", sentAt = "" } = req.body || {};
  const safeName = String(name).trim();
  const safeEmail = String(email).trim();
  const safeMessage = String(message).trim();

  if (!safeName || !safeEmail || !safeMessage) {
    res.status(400).json({ ok: false, error: "name, email and message are required." });
    return;
  }

  const text = [
    "📩 Новая заявка с сайта",
    "",
    `👤 Имя: ${safeName}`,
    `✉️ Email: ${safeEmail}`,
    `🧩 Source: ${source}`,
    sentAt ? `⏱️ Sent at: ${sentAt}` : null,
    "",
    "💬 Сообщение:",
    safeMessage,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    const tgPayload = await tgRes.json();
    if (!tgRes.ok || !tgPayload?.ok) {
      res.status(502).json({ ok: false, error: "Telegram API error." });
      return;
    }

    res.status(200).json({ ok: true });
  } catch {
    res.status(500).json({ ok: false, error: "Unexpected server error." });
  }
}
