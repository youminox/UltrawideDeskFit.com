"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

export default function UltrawideChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am the UltrawideDeskFit.com AI Advisor. Tell me your desk width and depth, and I will help you compare 34\", 38\", 40\", 49\", or 57\" monitors, speaker clearance, and heavy-duty VESA arms.",
      suggestedOptions: [
        "Does a 49-inch monitor fit a 60x30 desk?",
        "34-inch vs 49-inch for a 48-inch desk",
        "Best heavy-duty arm for Samsung Odyssey G9",
      ],
    },
  ]);

  const visitorIdRef = useRef<string>("udf-visitor");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("udf_visitor_id");
      if (stored) {
        visitorIdRef.current = stored;
      } else {
        const id = "udf-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("udf_visitor_id", id);
        visitorIdRef.current = id;
      }
    } catch {
      // ignore storage errors
    }

    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          site_domain: "UltrawideDeskFit.com",
          visitor_id: visitorIdRef.current,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "",
          message: msg,
        }),
      });
      const data = await res.json();
      if (data.session_id && !sessionId) setSessionId(data.session_id);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "I can help you check monitor width, stand depth, and speaker clearance. Try entering your desk dimensions in the calculator above!",
          suggestedOptions: Array.isArray(data.suggested_options) ? data.suggested_options : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup — please try again in a moment or use the Ultrawide Desk Fit Calculator on the home page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[480px] w-[340px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-[375px]">
          <div className="flex items-center justify-between bg-[#0b1622] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">UltrawideDeskFit AI Advisor</p>
              <p className="text-[11px] text-sky-300">Desk Clearance &amp; Mount Helper (EN)</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs bg-slate-50">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0284c7] text-white"
                      : "bg-white border border-slate-200 text-slate-800 shadow-2xs"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.suggestedOptions && m.suggestedOptions.length > 0 && idx === messages.length - 1 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedOptions.map((opt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-[#0369a1] hover:bg-sky-100 transition cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-[11px] text-slate-500 italic px-1">Calculating desk clearance...</div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about desk size, speakers, or VESA arm..."
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0284c7] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#0b1622] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-40 hover:bg-[#0284c7] transition cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#0b1622] px-4 py-3 text-xs font-extrabold text-white shadow-xl border border-sky-400/30 hover:bg-[#13263a] transition cursor-pointer"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          Desk Fit AI Chat
        </button>
      )}
    </div>
  );
}
