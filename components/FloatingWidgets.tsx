"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, Sparkles, X, Send } from "lucide-react";

const WHATSAPP_NUMBER = "923159687096"; // Client ka real WhatsApp number (without +)

interface Message {
  role: "user" | "bot";
  text: string;
  showWhatsAppCTA?: boolean;
  waMessage?: string;
}

function getSmartReply(query: string): {
  text: string;
  showWhatsAppCTA?: boolean;
  waMessage?: string;
} {
  const q = query.toLowerCase().trim();

  if (/^(hi|hello|hey|salam|assalam|aoa|hy)\b/.test(q)) {
    return {
      text: "Walaikum Assalam! 👋 Welcome to The Oral House. Apna morning routine upgrade karein with THE V++ARC — ask me about price, Karachi free delivery, or packs!",
    };
  }

  if (
    q.includes("price") ||
    q.includes("rate") ||
    q.includes("kitne") ||
    q.includes("kitnay") ||
    q.includes("cost") ||
    q.includes("discount") ||
    q.includes("offer") ||
    q.includes("checkout") ||
    q.includes("rs")
  ) {
    return {
      text: "🦷 THE V++ARC Launch Offer sirf Rs 550 mein (Original Rs 777 — Save Rs 227). Koi hidden checkout charges nahi—Karachi mein delivery bilkul FREE hai!",
      showWhatsAppCTA: true,
      waMessage:
        "Hi The Oral House! I want to order THE V++ARC (Rs 550 launch offer).",
    };
  }

  if (
    q.includes("delivery") ||
    q.includes("dc") ||
    q.includes("karachi") ||
    q.includes("lahore") ||
    q.includes("islamabad") ||
    q.includes("cod") ||
    q.includes("cash") ||
    q.includes("shipping") ||
    q.includes("city")
  ) {
    return {
      text: "🚚 Karachi mein Free Delivery (Free DC) hai! Baqi cities mein bhi Cash on Delivery (COD) available hai.",
      showWhatsAppCTA: true,
      waMessage:
        "Hi The Oral House! Please share delivery & COD details for THE V++ARC.",
    };
  }

  if (
    q.includes("pack") ||
    q.includes("duo") ||
    q.includes("family") ||
    q.includes("bundle") ||
    q.includes("bulk")
  ) {
    return {
      text: "📦 Aap single brush (Rs 550), Duo Pack, ya Family Pack ke liye direct WhatsApp par discount/bundle details le sakte hain.",
      showWhatsAppCTA: true,
      waMessage:
        "Hi The Oral House! I want to ask about THE V++ARC bundles / packs.",
    };
  }

  if (
    q.includes("feature") ||
    q.includes("bristle") ||
    q.includes("soft") ||
    q.includes("gum") ||
    q.includes("pain") ||
    q.includes("bleed") ||
    q.includes("quality") ||
    q.includes("kaisa") ||
    q.includes("routine") ||
    q.includes("gentle") ||
    q.includes("ordinary")
  ) {
    return {
      text: "✨ Designed for a gentler clean! THE V++ARC mein ultra-soft precision bristles aur ergonomic grip hai jo aap ke morning routine ko upgrade karta hai bina gums ko hurt kiye.",
    };
  }

  if (
    q.includes("order") ||
    q.includes("buy") ||
    q.includes("lena") ||
    q.includes("chahiye") ||
    q.includes("book") ||
    q.includes("whatsapp") ||
    q.includes("number")
  ) {
    return {
      text: "Order ke liye niche WhatsApp button dabayein aur apna naam + address bhej dein (Cash on Delivery).",
      showWhatsAppCTA: true,
      waMessage:
        "Hi The Oral House! I would like to place an order for THE V++ARC.",
    };
  }

  return {
    text: "THE V++ARC toothbrush Rs 550 mein available hai (Free Delivery in Karachi). Direct order ya details ke liye WhatsApp par message karein!",
    showWhatsAppCTA: true,
  };
}

export default function FloatingWidgets() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Assalam-o-Alaikum! 👋 Welcome to The Oral House. Price, Karachi free delivery, ya V++ARC ke baare mein poochein!",
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const openWhatsApp = (customText?: string) => {
    const text = encodeURIComponent(
      customText ||
        "Hi The Oral House! I visited your website and want to order THE V++ARC (Rs 550)."
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  const sendMessage = (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;

    const replyObj = getSmartReply(query);

    setMessages((prev) => [
      ...prev,
      { role: "user", text: query },
      {
        role: "bot",
        text: replyObj.text,
        showWhatsAppCTA: replyObj.showWhatsAppCTA,
        waMessage: replyObj.waMessage,
      },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="w-[340px] sm:w-[370px] rounded-2xl bg-white shadow-2xl border border-teal-100 overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-teal-700 to-emerald-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <div>
                <h4 className="font-semibold text-sm">Oral House Assistant</h4>
                <p className="text-[11px] text-teal-100">
                  Instant replies • Prices & Delivery
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="h-72 overflow-y-auto p-3 space-y-3 bg-slate-50 text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-teal-700 text-white rounded-br-none"
                      : "bg-white text-slate-700 border border-slate-200 rounded-bl-none shadow-sm"
                  }`}
                >
                  {msg.text}

                  {msg.showWhatsAppCTA && (
                    <button
                      type="button"
                      onClick={() => openWhatsApp(msg.waMessage)}
                      className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold py-2 px-3 rounded-xl transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Order Now on WhatsApp
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto">
            {[
              "Price kya hai?",
              "Karachi delivery free?",
              "V++ARC features?",
              "Packs / Bulk?",
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="text-xs whitespace-nowrap bg-teal-50 text-teal-800 hover:bg-teal-100 px-2.5 py-1 rounded-full border border-teal-200 transition"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Sawal poochein..."
              className="flex-1 text-sm px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-teal-600 text-slate-800"
            />
            <button
              type="submit"
              className="bg-teal-700 hover:bg-teal-800 text-white p-2.5 rounded-xl transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <div className="flex items-center py-4 gap-3">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 bg-teal-800 hover:bg-teal-900 text-white px-4 py-3 rounded-full shadow-lg transition font-medium text-sm"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isOpen ? "Close Chat" : "Ask Assistant"}</span>
        </button>

        <button
          type="button"
          onClick={() => openWhatsApp()}
          aria-label="Chat on WhatsApp"
          className=" hover:bg-[#20bd5a] text-white  rounded-full shadow-lg transition transform hover:scale-105"
        >
          {/* <MessageCircle className="w-6 h-6 fill-white" /> */}
          <img src="/Socialmedia/whatsapp.webp" alt="" width={"50px"} />
        </button>
      </div>
    </div>
  );
}