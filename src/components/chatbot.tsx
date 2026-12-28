"use client";

import { useEffect, useRef, useState } from "react";
import "./chatbot.css";

type LinkItem = {
  url: string;
  label: string;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  links?: LinkItem[];
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [previousResponseId, setPreviousResponseId] = useState<
    string | undefined
  >();

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, isOpen]);

  async function sendMessage() {
    if (!question.trim() || loading) return;

    const userQuestion = question.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
          previousResponseId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      setPreviousResponseId(data.conversationId);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
          links: data.links,
        },
      ]);
    } catch (error) {
      console.error("Chat frontend error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Unknown error occurred.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chatbot-root">
      {/* Floating Help Button */}
      {!isOpen && (
        <button
          type="button"
          className="chatbot-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open Help Chat"
        >
          <svg
            className="chatbot-launcher-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>Help</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="chatbot-window"
          role="dialog"
          aria-label="Customer Support Chat"
        >
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">CS</div>
              <div>
                <h2 className="chatbot-title">Customer Support</h2>
                <p className="chatbot-status">
                  <span className="chatbot-status-dot" />
                  Online &amp; ready to help
                </p>
              </div>
            </div>

            <button
              type="button"
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.length === 0 && (
              <div className="chatbot-empty">
                <div className="chatbot-empty-icon">💬</div>
                <p className="chatbot-empty-title">
                  How can we help you today?
                </p>
                <p className="chatbot-empty-subtitle">
                  Ask about our hours, services, or appointments.
                </p>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={`chatbot-msg-row ${
                  message.role === "user"
                    ? "chatbot-msg-row--user"
                    : "chatbot-msg-row--assistant"
                }`}
              >
                <span className="chatbot-msg-label">
                  {message.role === "user" ? "You" : "Assistant"}
                </span>
                <div
                  className={`chatbot-bubble ${
                    message.role === "user"
                      ? "chatbot-bubble--user"
                      : "chatbot-bubble--assistant"
                  }`}
                >
                  {message.content}

                  {message.links && message.links.length > 0 && (
                    <div className="chatbot-links">
                      {message.links.map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          className="chatbot-link-btn"
                        >
                          {link.label} →
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="chatbot-msg-row chatbot-msg-row--assistant">
                <span className="chatbot-msg-label">Assistant</span>
                <div className="chatbot-bubble chatbot-bubble--assistant chatbot-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input Area */}
          <div className="chatbot-input-area">
            <div className="chatbot-input-box">
              <input
                type="text"
                className="chatbot-input"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask me anything..."
              />
              <button
                type="button"
                className="chatbot-send"
                onClick={sendMessage}
                disabled={loading || !question.trim()}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}