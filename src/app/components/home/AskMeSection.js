'use client'

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { SendHorizontal, Sparkles } from "lucide-react";

export default function AskMeSection() {
  const { t } = useTranslation();
  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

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
    <motion.section
      id="ask-me"
      className="mt-20 scroll-mt-24"
      variants={fadeIn}
      initial="show"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold text-white">
          <span className="text-violet-400">#</span>{t("sections.askMe")}
        </h2>
        <Sparkles size={16} className="text-violet-400" />
      </div>

      <p className="mt-3 text-sm text-zinc-400">{t("askMe.intro")}</p>

      <div className="mt-6 rounded-md border border-white/20 bg-zinc-900/40 overflow-hidden">
        <div className="border-b border-white/20 px-4 py-2 text-xs text-zinc-500">
          {t("askMe.promptLabel")}
        </div>

        <div ref={scrollRef} className="max-h-[420px] min-h-40 overflow-y-auto px-4 py-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-md border border-violet-500/50 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300 hover:bg-violet-500/20 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className="text-sm leading-relaxed">
              <div className={m.role === "user" ? "text-zinc-400" : "text-violet-300"}>
                {m.role === "user" ? t("askMe.promptLabel") : t("askMe.aiLabel")}
              </div>
              <div className="mt-1 whitespace-pre-wrap text-zinc-200">
                {m.content || (isStreaming && i === messages.length - 1 ? t("askMe.thinking") : "")}
              </div>
            </div>
          ))}

          {error && <div className="text-sm text-red-400">{error}</div>}
        </div>

        <form onSubmit={handleSubmit} className="border-t border-white/20 p-3 flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            maxLength={500}
            placeholder={t("askMe.placeholder")}
            disabled={isStreaming}
            className="flex-1 resize-none rounded-md border border-white/20 bg-transparent px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-violet-500/50 focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isStreaming || !input.trim()}
            aria-label={t("askMe.send")}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-violet-500/50 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20 disabled:opacity-40 disabled:hover:bg-violet-500/10 transition-colors"
          >
            <SendHorizontal size={16} />
          </button>
        </form>
      </div>

      <p className="mt-2 text-xs text-zinc-500">{t("askMe.disclaimer")}</p>
    </motion.section>
  );
}
