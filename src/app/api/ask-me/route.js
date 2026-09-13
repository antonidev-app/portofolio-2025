import OpenAI from "openai";
import { buildSystemPrompt } from "@/lib/ai-profile-context";

const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY = 6;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;

// Best-effort per-instance rate limit. Resets on cold start/redeploy —
// good enough to blunt cost spikes on a low-traffic portfolio site.
const requestLog = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return timestamps.length > RATE_LIMIT_MAX_REQUESTS;
}

export async function POST(req) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const messages = Array.isArray(body?.messages) ? body.messages : [];
  if (messages.length === 0) {
    return Response.json({ error: "No messages provided." }, { status: 400 });
  }

  const lastMessage = messages[messages.length - 1];
  if (
    !lastMessage ||
    typeof lastMessage.content !== "string" ||
    lastMessage.content.trim().length === 0
  ) {
    return Response.json({ error: "Last message must have content." }, { status: 400 });
  }
  if (lastMessage.content.length > MAX_MESSAGE_LENGTH) {
    return Response.json(
      { error: `Message is too long (max ${MAX_MESSAGE_LENGTH} characters).` },
      { status: 400 }
    );
  }

  const history = messages
    .slice(-MAX_HISTORY)
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_LENGTH) }));

  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "AI is not configured yet. Missing OPENAI_API_KEY." },
      { status: 503 }
    );
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  let stream;
  try {
    stream = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-5-mini",
      messages: [{ role: "system", content: buildSystemPrompt() }, ...history],
      max_completion_tokens: 700,
      temperature: 0.7,
      stream: true,
    });
  } catch (err) {
    console.error("ask-me: OpenAI request failed", err);
    return Response.json({ error: "Failed to reach the AI service." }, { status: 502 });
  }

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const delta = chunk.choices?.[0]?.delta?.content;
          if (delta) controller.enqueue(encoder.encode(delta));
        }
      } catch (err) {
        console.error("ask-me: stream error", err);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
