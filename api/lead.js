function cleanText(value, maxLength) {
  if (typeof value !== "string") return null;
  const text = value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
  return text.length > 0 && text.length <= maxLength ? text : null;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const token = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || "").trim();
  if (!token || !chatId) {
    console.error("Telegram lead endpoint is missing required environment variables");
    return res.status(503).json({ ok: false, error: "Service is not configured" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (error) {
      return res.status(400).json({ ok: false, error: "Invalid request body" });
    }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ ok: false, error: "Invalid request body" });
  }

  const name = cleanText(body.name, 80);
  const messenger = body.messenger;
  const contact = cleanText(body.contact, 100);
  const language = body.language;
  const direction = cleanText(body.direction, 120);
  const validContact = messenger === "Telegram"
    ? contact && /^@?[A-Za-z0-9_]{4,32}$/.test(contact)
    : messenger === "WhatsApp" && contact && /^\+?[\d ()-]{7,16}$/.test(contact);

  if (!name || name.length < 2 || !validContact ||
      (language !== "AZ" && language !== "RU") || !direction) {
    return res.status(400).json({ ok: false, error: "Invalid application details" });
  }

  const message = [
    "New Sintax.az application",
    `Name: ${name}`,
    `Course: ${direction}`,
    `Lesson language: ${language}`,
    `Contact via ${messenger}: ${contact}`
  ].join("\n");

  let telegramResponse;
  try {
    telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message })
    });
  } catch (error) {
    console.error("Telegram lead request failed", error.name);
    return res.status(502).json({ ok: false, error: "Delivery failed" });
  }

  let telegramResult;
  try {
    telegramResult = await telegramResponse.json();
  } catch (error) {
    console.error("Telegram returned an invalid response", telegramResponse.status);
    return res.status(502).json({ ok: false, error: "Delivery failed" });
  }

  if (!telegramResponse.ok || !telegramResult || telegramResult.ok !== true) {
    console.error("Telegram rejected a lead", telegramResponse.status);
    return res.status(502).json({ ok: false, error: "Delivery failed" });
  }

  return res.status(200).json({ ok: true });
};
