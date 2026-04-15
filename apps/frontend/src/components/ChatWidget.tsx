"use client";

import { MessageCircle, X, Send, Bot } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
}

/** Amazon Lex v2 chat widget — floating button + conversation panel */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: "0", role: "bot", text: "Hi! I'm ShopWave Assistant. How can I help you today?" },
  ]);

  /** Send message to Lex v2 via API route */
  async function send() {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", text: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    try {
      const res = await fetch("/api/lex", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const { reply } = await res.json();
      setMessages((m) => [...m, { id: Date.now().toString(), role: "bot", text: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { id: Date.now().toString(), role: "bot", text: "Sorry, I'm having trouble connecting. Please try again." },
      ]);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* Chat panel */}
      {open && (
        <div className="flex h-[480px] w-80 flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-card shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-surface-border bg-brand-500 px-4 py-3">
            <Bot className="h-5 w-5 text-white" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">ShopWave Assistant</p>
              <p className="text-xs text-brand-100">Powered by Amazon Lex</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-3 p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={clsx("flex", m.role === "user" ? "justify-end" : "justify-start")}
              >
                <p
                  className={clsx(
                    "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm",
                    m.role === "user"
                      ? "bg-brand-500 text-white rounded-br-sm"
                      : "bg-surface border border-surface-border text-white rounded-bl-sm"
                  )}
                >
                  {m.text}
                </p>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-surface-border p-3">
            <form
              onSubmit={(e) => { e.preventDefault(); send(); }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything…"
                className="input py-2 text-sm"
              />
              <button type="submit" className="btn-primary p-2.5 shrink-0">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 shadow-lg shadow-brand-500/30 transition-all hover:bg-brand-600 active:scale-95"
        aria-label="Open chat"
      >
        {open ? <X className="h-6 w-6 text-white" /> : <MessageCircle className="h-6 w-6 text-white" />}
      </button>
    </div>
  );
}
