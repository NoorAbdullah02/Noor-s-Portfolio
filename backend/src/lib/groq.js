// Best model first; the smaller one takes over when it is rate limited.
const MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

export class AiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

// Tries each model in turn until one accepts the request.
async function groqRequest({ messages, maxTokens, temperature, json, stream }, read) {
  if (!process.env.GROQ_API_KEY) throw new AiError("AI assistant not configured", 503);

  let lastStatus = 502;
  for (const model of MODELS) {
    let res;
    try {
      res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: maxTokens,
          temperature,
          reasoning_effort: "low",
          ...(stream ? { stream: true } : {}),
          ...(json ? { response_format: { type: "json_object" } } : {}),
        }),
        signal: AbortSignal.timeout(30000),
      });
    } catch (err) {
      console.error(`Groq request failed (${model}):`, err.message);
      lastStatus = 502;
      continue;
    }

    if (res.ok) {
      const content = await read(res);
      if (content) return content;
      lastStatus = 502;
      continue;
    }

    lastStatus = res.status;
    const body = await res.text().catch(() => "");
    console.error(`Groq API error (${model}):`, res.status, body.slice(0, 160));
    if (res.status !== 429 && res.status < 500) break;
  }

  throw new AiError(
    lastStatus === 429 ? "The AI is busy right now. Please wait a few seconds and try again." : "AI service temporarily unavailable",
    lastStatus === 429 ? 429 : 502
  );
}

export async function groqChat({ messages, maxTokens = 900, temperature = 0.5, json = false }) {
  return groqRequest({ messages, maxTokens, temperature, json }, async (res) => {
    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim();
  });
}

// Calls onText for each piece as it arrives and resolves with the whole reply.
export async function groqStream({ messages, maxTokens = 900, temperature = 0.5, onText }) {
  return groqRequest({ messages, maxTokens, temperature, stream: true }, async (res) => {
    const decoder = new TextDecoder();
    let buffer = "";
    let full = "";
    for await (const chunk of res.body) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop();
      for (const line of lines) {
        const data = line.startsWith("data:") ? line.slice(5).trim() : "";
        if (!data || data === "[DONE]") continue;
        const piece = JSON.parse(data).choices?.[0]?.delta?.content;
        if (piece) {
          full += piece;
          onText(piece);
        }
      }
    }
    return full.trim();
  });
}
