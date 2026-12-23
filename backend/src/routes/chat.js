import express from "express";
import { buildSystemPrompt } from "../lib/portfolioContext.js";
import { groqChat, groqStream } from "../lib/groq.js";
import { addChatLog } from "../lib/chatLogStore.js";
import { cleanVisitorId } from "../lib/visitStore.js";
import { isLoopback } from "./visit.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { messages } = req.body ?? {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ message: "messages array required" });
  }

  const history = messages.slice(-8).map((m) => ({
    role: m.role === "user" ? "user" : "assistant",
    content: String(m.content ?? "").slice(0, 1500),
  }));

  const stream = req.body?.stream === true;
  let reply;
  try {
    const request = { messages: [{ role: "system", content: await buildSystemPrompt() }, ...history], maxTokens: 900, temperature: 0.2 };
    if (stream) {
      reply = await groqStream({
        ...request,
        onText: (piece) => {
          if (!res.headersSent) {
            // no-transform stops the compression middleware buffering the stream
            res.set({ "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no" });
          }
          res.write(piece);
        },
      });
      res.end();
    } else {
      reply = await groqChat(request);
      res.json({ reply });
    }
  } catch (err) {
    // Part of the answer is already on the wire: cut the connection so the client reports it.
    if (res.headersSent) return res.destroy();
    return res.status(err.status || 502).json({ message: err.message || "AI service temporarily unavailable" });
  }

  const question = [...history].reverse().find((m) => m.role === "user")?.content;
  const ip = (req.headers["x-forwarded-for"]?.split(",")[0] || req.ip || "unknown").trim();
  if (question && (!isLoopback(ip) || process.env.TRACK_LOCALHOST === "true")) {
    addChatLog({
      visitorId: cleanVisitorId(req.body?.visitorId),
      ip,
      question,
      answer: reply.replace(/\n\s*(GOTO|FOLLOWUPS):.*$/s, "").trim(),
    }).catch((err) => console.error("Failed to log chat:", err.message));
  }
});

export default router;
