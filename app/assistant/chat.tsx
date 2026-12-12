"use client";

import { FormEvent, useState } from "react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type ChatProps = {
  conversationId: string | null;
  initialMessages: Message[];
};

export default function AssistantChat({ conversationId: initialId, initialMessages }: ChatProps) {
  const [conversationId, setConversationId] = useState(initialId);
  const [messages, setMessages] = useState(initialMessages);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = message.trim();
    if (!text || busy) return;

    setError("");
    setMessage("");
    setMessages((current) => [...current, { id: crypto.randomUUID(), role: "user", content: text }]);
    setBusy(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, conversationId }),
      });
      const result = await response.json();

      if (!response.ok) {
        if (result.conversationId && !conversationId) {
          setConversationId(result.conversationId);
          window.history.replaceState(null, "", `/assistant?conversation=${result.conversationId}`);
        }
        throw new Error(result.error || "تعذر إرسال الرسالة.");
      }

      setConversationId(result.conversationId);
      window.history.replaceState(null, "", `/assistant?conversation=${result.conversationId}`);
      setMessages((current) => [...current, {
        id: crypto.randomUUID(),
        role: "assistant",
        content: result.text,
      }]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "حدث خطأ غير متوقع.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="assistant-panel">
      <div className="assistant-messages" aria-live="polite">
        {messages.length === 0 && (
          <div className="assistant-empty">
            <span className="assistant-symbol">✳</span>
            <h2>كيف أقدر أساعدك اليوم؟</h2>
            <p>ابدأ محادثتك مع مساعد وهب الذكي. ستُحفظ رسائلك في حسابك.</p>
          </div>
        )}
        {messages.map((item) => (
          <article className={`chat-message ${item.role}`} key={item.id}>
            <span className="message-role">{item.role === "user" ? "أنت" : "مساعد وهب"}</span>
            <p>{item.content}</p>
          </article>
        ))}
        {busy && <div className="chat-pending">مساعد وهب يكتب الآن…</div>}
      </div>

      {error && <p className="auth-error chat-error" role="alert">{error}</p>}

      <form className="assistant-composer" onSubmit={send}>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="اكتب رسالتك هنا…"
          rows={3}
          maxLength={12000}
          disabled={busy}
          aria-label="رسالتك إلى مساعد وهب"
        />
        <div className="composer-footer">
          <span>{message.length.toLocaleString("ar-SA")} / 12,000</span>
          <button type="submit" disabled={busy || !message.trim()}>
            {busy ? "جارٍ الإرسال…" : "إرسال الرسالة"}
          </button>
        </div>
      </form>
    </section>
  );
}
