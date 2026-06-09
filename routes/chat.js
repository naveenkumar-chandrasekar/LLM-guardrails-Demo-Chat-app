import { Router } from "express";

const router = Router();

// ── Provider adapters ────────────────────────────────────────────────────────

async function callOllama(messages, model) {
  const url = `${process.env.OLLAMA_URL || "http://localhost:11434"}/api/chat`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages, stream: false }),
  });
  if (!res.ok) throw new Error(`Ollama error ${res.status}`);
  const data = await res.json();
  return data.message?.content ?? "";
}

async function callOpenAI(messages, model) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({ model, messages }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `OpenAI error ${res.status}`);
  }
  const data = await res.json();
  return data.choices[0].message.content;
}

async function callAnthropic(messages, model) {
  const system = messages.find((m) => m.role === "system")?.content;
  const conversation = messages.filter((m) => m.role !== "system");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      messages: conversation,
      max_tokens: 1024,
      ...(system && { system }),
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Anthropic error ${res.status}`);
  }
  const data = await res.json();
  return data.content[0].text;
}

const PROVIDERS = { ollama: callOllama, openai: callOpenAI, anthropic: callAnthropic };

// ── Route ────────────────────────────────────────────────────────────────────

router.post("/", async (req, res) => {
  const { messages, provider = "ollama", model = "llama3.2" } = req.body;
  const start = Date.now();

  if (!messages?.length) {
    return res.status(400).json({ error: "messages is required" });
  }

  const call = PROVIDERS[provider];
  if (!call) {
    return res.status(400).json({ error: `Unknown provider: ${provider}` });
  }

  try {
    const content = await call(messages, model);
    // guardrailsMiddleware intercepts this res.json to run output checks
    res.json({ content, provider, model, latencyMs: Date.now() - start });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

export default router;
