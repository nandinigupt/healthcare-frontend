"use client";
import { useState } from "react";

const faqSuggestions = [
  "How can I get medical help?",
  "How do I become a volunteer?",
  "Is this service free?",
  "When will I get a response?",
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hello 👋 I’m your Healthcare Support Assistant. How can I help you?",
    },
  ]);
  const [input, setInput] = useState("");

  // ✅ BACKEND-INTEGRATED SEND MESSAGE
  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // show user message instantly
    setMessages((prev) => [...prev, { from: "user", text }]);
    setInput("");

    try {
      const res = await fetch("http://localhost:5000/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      // show bot reply from backend
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: data.reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "Sorry, the service is temporarily unavailable.",
        },
      ]);
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="
            fixed bottom-5 right-5 z-50
            bg-gradient-to-r from-emerald-500 to-[#F9736B]
            text-white px-5 py-3 rounded-full
            shadow-xl hover:scale-105 transition
          "
        >
          💬 Ask Support
        </button>
      )}

      {/* Chat Panel */}
      {open && (
        <div
          className="
            fixed bottom-0 right-0 z-50
            w-full h-[85vh]
            md:bottom-5 md:right-5 md:w-[400px] md:h-[540px]
            bg-white/90 backdrop-blur
            rounded-t-3xl md:rounded-2xl
            shadow-2xl flex flex-col border
          "
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-4 flex justify-between items-center rounded-t-3xl md:rounded-t-2xl">
            <div>
              <h3 className="font-semibold text-sm">Healthcare AI Assistant</h3>
              <p className="text-xs opacity-90">Instant FAQs & Guidance</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-lg">
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[80%] px-3 py-2 rounded-xl ${
                  msg.from === "user"
                    ? "ml-auto bg-sky-100 text-slate-800"
                    : "bg-emerald-50 text-slate-700"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {/* Suggestions */}
            <div>
              <p className="text-xs text-slate-400 mb-2">
                Quick questions you can ask
              </p>
              <div className="grid gap-2">
                {faqSuggestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(q)}
                    className="
                      text-left bg-slate-50 hover:bg-slate-100
                      p-2 rounded-lg text-xs transition
                    "
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="border-t p-3 flex gap-2 bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="
                flex-1 border rounded-lg px-3 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-emerald-400
              "
            />
            <button
              onClick={() => sendMessage(input)}
              className="
                bg-emerald-500 hover:bg-emerald-600
                text-white px-4 rounded-lg
              "
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
