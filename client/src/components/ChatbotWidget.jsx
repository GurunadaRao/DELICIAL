import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { getJSON, setJSON } from "../utils/storage";
import api from "../utils/axios";

const defaultSuggestions = [
  "Show me spicy dishes",
  "What are today's offers?",
  "Help me reserve a table",
];

function getSuggestionsByPath(pathname) {
  if (pathname.startsWith("/menu") || pathname.startsWith("/product")) {
    return [
      "Show me spicy dishes",
      "Suggest veg dishes",
      "What should I try first?",
    ];
  }

  if (pathname.startsWith("/payment") || pathname.startsWith("/checkout")) {
    return [
      "How do I complete checkout?",
      "Which payment options are available?",
      "Is my order summary correct?",
    ];
  }

  if (pathname.startsWith("/reservation")) {
    return [
      "Help me reserve a table",
      "What details are required?",
      "Can I request private dining?",
    ];
  }

  if (pathname.startsWith("/contact")) {
    return [
      "How can I reach support?",
      "Where is Delicial located?",
      "Can I call for reservation help?",
    ];
  }

  return defaultSuggestions;
}

function getBotReply(input) {
  const text = input.toLowerCase();

  if (text.includes("spicy")) {
    return "You can explore spicy picks in Menu like Chicken 65 and select the spicy tags on cards for faster discovery.";
  }
  if (text.includes("offer") || text.includes("discount")) {
    return "Current highlight: 20% off on your first order. Check the offer banner at the bottom of the Menu page.";
  }
  if (text.includes("reserve") || text.includes("table")) {
    return "You can complete your booking in the Reservation page using the multi-step form. I can guide you step by step if needed.";
  }
  if (text.includes("checkout") || text.includes("payment")) {
    return "For checkout, add items to cart from product pages and proceed via the Checkout tab in the navbar.";
  }

  return "I can help with menu suggestions, offers, reservation flow, and checkout guidance. Ask me anything about Delicial.";
}

async function getBotReplyFromApi(input) {
  const response = await api.post("/chat/message", { message: input });
  return response?.data?.data;
}

export default function ChatbotWidget() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(() => getJSON("chatbotOpen", false));
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState(() =>
    getJSON("chatbotMessages", [
      {
        id: 1,
        from: "bot",
        text: "Hi, I'm Delicial Assistant. Need help with menu, offers, reservation, or checkout?",
      },
    ]),
  );

  const starterSuggestions = useMemo(
    () => getSuggestionsByPath(location.pathname.toLowerCase()),
    [location.pathname],
  );

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  useEffect(() => {
    setJSON("chatbotOpen", isOpen);
  }, [isOpen]);

  useEffect(() => {
    setJSON("chatbotMessages", messages);
  }, [messages]);

  const sendMessage = async (rawText) => {
    const text = rawText?.trim();
    if (!text || isSending) return;

    const userMsg = {
      id: Date.now(),
      from: "user",
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setIsSending(true);
    try {
      const apiReply = await getBotReplyFromApi(text);
      const botMsg = {
        id: Date.now() + 1,
        from: "bot",
        text: apiReply?.answer || getBotReply(text),
        citations: apiReply?.citations || [],
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      const fallbackBotMsg = {
        id: Date.now() + 1,
        from: "bot",
        text: getBotReply(text),
      };
      setMessages((prev) => [...prev, fallbackBotMsg]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[70]">
      {isOpen && (
        <div className="w-[calc(100vw-2rem)] max-w-sm h-[65vh] max-h-[520px] mb-3 rounded-2xl border border-black/10 bg-white shadow-2xl overflow-hidden">
          <div className="h-14 px-4 bg-stone-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot size={18} />
              <p className="font-semibold">Delicial Assistant</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1 hover:bg-white/10"
              aria-label="Close chatbot"
            >
              <X size={18} />
            </button>
          </div>

          <div className="h-[calc(100%-7.8rem)] overflow-y-auto p-3 bg-stone-50 space-y-2">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                  msg.from === "user"
                    ? "ml-auto bg-red-600 text-white"
                    : "bg-white border border-stone-200 text-stone-800"
                }`}
              >
                {msg.text}
                {Array.isArray(msg.citations) && msg.citations.length > 0 && (
                  <p className="mt-1 text-[10px] text-stone-500">
                    Source: {msg.citations[0]}
                  </p>
                )}
              </div>
            ))}

            <div className="pt-2 flex flex-wrap gap-2">
              {starterSuggestions.map((item) => (
                <button
                  key={item}
                  onClick={() => sendMessage(item)}
                  className="text-xs rounded-full border border-stone-300 bg-white px-3 py-1.5 hover:border-red-300 hover:text-red-700"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="h-16 border-t border-stone-200 bg-white p-2 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage(input);
              }}
              placeholder="Ask Delicial Assistant..."
              className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm outline-none focus:border-red-400"
              disabled={isSending}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!canSend || isSending}
              className="h-10 w-10 rounded-xl bg-red-600 text-white grid place-items-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-red-700"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-14 w-14 rounded-full bg-red-600 text-white shadow-xl grid place-items-center hover:bg-red-700"
        aria-label="Toggle chatbot"
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
