'use client'

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { SendHorizontal, Sparkles } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function AskMeSection() {
  const { t } = useTranslation();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState("");

  const scrollRef = useRef(null);
  const suggestions = t("askMe.suggestions", { returnObjects: true });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  async function sendMessage(text) {
    const content = text.trim();
    if (!content || isStreaming) return;

    setError("");
    const nextMessages = [...messages, { role: "user", content }];
    setMessages([...nextMessages, { role: "assistant", content: "" }]);
    setInput("");
    setIsStreaming(true);

    try {
      const res = await fetch("/api/ask-me", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!res.ok || !res.body) {
        setError(res.status === 429 ? t("askMe.errorRateLimited") : t("askMe.errorGeneric"));
        setMessages(nextMessages);
        setIsStreaming(false);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessages([...nextMessages, { role: "assistant", content: accumulated }]);
      }
    } catch {
      setError(t("askMe.errorGeneric"));
      setMessages(nextMessages);
    } finally {
      setIsStreaming(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  return (
    <section id="ask-me" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <SectionHeading index="04 / AI" title={t("sections.askMe")}>
        {t("askMe.intro")}
      </SectionHeading>

      <Reveal className="relative mt-10">
        <div className="pointer-events-none absolute -inset-px rounded-[2rem] bg-gradient-to-br from-accent/40 via-transparent to-lime/30 opacity-60 blur-sm" />
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface">
          <div className="flex items-center gap-2 border-b border-line px-5 py-3 font-mono text-xs text-zinc-500">
            <Sparkles size={14} className="text-lime" />
            {t("askMe.promptLabel")}
          </div>

          <div ref={scrollRef} className="max-h-[440px] min-h-48 space-y-5 overflow-y-auto px-5 py-5">
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => sendMessage(s)}
                    className="rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "user" ? "bg-accent-strong text-white" : "border border-line bg-surface-2 text-zinc-200"
                  }`}
                >
                  <div className={`mb-1 font-mono text-[11px] ${m.role === "user" ? "text-white/70" : "text-accent"}`}>
                    {m.role === "user" ? t("askMe.promptLabel") : t("askMe.aiLabel")}
                  </div>
                  <div className="whitespace-pre-wrap">
                    {m.content || (isStreaming && i === messages.length - 1 ? t("askMe.thinking") : "")}
                  </div>
                </div>
              </div>
            ))}

            {error && <div className="text-sm text-red-400">{error}</div>}
          </div>

          <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-line p-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              maxLength={500}
              placeholder={t("askMe.placeholder")}
              disabled={isStreaming}
              className="flex-1 resize-none rounded-2xl border border-line bg-transparent px-4 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-accent/60 focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isStreaming || !input.trim()}
              aria-label={t("askMe.send")}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-black transition-transform hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
            >
              <SendHorizontal size={16} />
            </button>
          </form>
        </div>
      </Reveal>

      <p className="mt-3 text-xs text-zinc-500">{t("askMe.disclaimer")}</p>
    </section>
  );
}
