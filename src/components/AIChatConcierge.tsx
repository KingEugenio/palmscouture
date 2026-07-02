import { useState, useRef, useEffect, FormEvent } from "react";
import { ChatMessage } from "../types";
import { MessageSquare, Send, Sparkles, X, RotateCcw, AlertCircle, Volume2 } from "lucide-react";

interface AIChatConciergeProps {
  onClose?: () => void;
}

export default function AIChatConcierge({ onClose }: AIChatConciergeProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init_1",
      role: "model",
      text: "Welcome to Palms Couture, where fabric draping meets spatial architecture. I am your Digital Design Concierge. Allow me to coordinate your Autumn wardrobe selection, advise on Calacatta marble pairings, or suggest neutral tones for your master estate.",
      createdAt: new Date().toISOString()
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const endOfChatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfChatRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const presetQuestions = [
    "Synthesize a luxury wardrobe styling look for a summer gala in Milan.",
    "Recommend material & stone pairings for a Cotswolds Japandi living room.",
    "Match an Alabaster Organza blouse with tailored trouser lines.",
    "Draft an elegant color palette for a light-flooded Parisian dining room."
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    setLoading(true);
    setErrorText(null);

    const userMessage: ChatMessage = {
      id: "user_" + Math.random().toString(36).substr(2, 9),
      role: "user",
      text: textToSend,
      createdAt: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setUserInput("");

    try {
      const response = await fetch("/api/gemini/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          chatHistory: messages
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Aesthetic consulting error.");
      }

      const modelMessage: ChatMessage = {
        id: "model_" + Math.random().toString(36).substr(2, 9),
        role: "model",
        text: data.text,
        createdAt: new Date().toISOString()
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "Apologies, the concierge connection was interrupted.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "init_1",
        role: "model",
        text: "Welcome to Palms Couture. I have reset our drawing board. What creative synthesis shall we outline today?",
        createdAt: new Date().toISOString()
      }
    ]);
    setErrorText(null);
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-lg bg-luxury-black border border-gold-base/40 rounded-lg shadow-2xl text-white overflow-hidden animate-soft-fade" id="ai-chat-concierge-container">
      {/* HEADER BAR */}
      <div className="flex items-center justify-between px-4 py-3 bg-luxury-charcoal border-b border-gold-base/20 shrink-0">
        <div className="flex items-center gap-2">
          <div className="relative">
            <span className="flex h-2.5 w-2.5 absolute right-0 top-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-light opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold-base"></span>
            </span>
            <div className="p-1 px-1.5 border border-gold-base/40 rounded-full bg-luxury-black">
              <Sparkles className="w-4 h-4 text-gold-light" />
            </div>
          </div>
          <div>
            <h4 className="font-serif text-sm text-gold-light uppercase tracking-wider font-semibold">Palms Couture Concierge</h4>
            <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest block leading-none">Senior Design Stylist AI</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleResetChat}
            title="Reset Board"
            className="p-1.5 hover:bg-luxury-black border border-transparent hover:border-gold-dark/40 text-zinc-400 hover:text-gold-light rounded transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-luxury-black border border-transparent hover:border-gold-dark/40 text-zinc-400 hover:text-gold-light rounded transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* CHAT MESSAGES BODY */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-luxury-black to-luxury-charcoal">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${
              msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
            }`}
          >
            <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase mb-1">
              {msg.role === "user" ? "Private Guest" : "Atelier Stylist"}
            </span>
            <div
              className={`p-3 text-xs leading-relaxed rounded ${
                msg.role === "user"
                  ? "bg-gold-dark/20 text-white border border-gold-base/30 rounded-tr-none"
                  : "bg-luxury-charcoal/80 text-luxury-gray-light border border-zinc-800 rounded-tl-none markdown-body"
              }`}
            >
              {msg.text.split("\n\n").map((para, idx) => {
                if (para.startsWith("* ") || para.startsWith("- ")) {
                  return (
                    <ul key={idx} className="list-disc pl-4 mb-2 space-y-1">
                      {para.split("\n").map((li, lidx) => (
                        <li key={lidx}>{li.replace(/^[\s*-]+/, "")}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={idx} className="mb-2 last:mb-0">{para}</p>;
              })}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex flex-col items-start max-w-[80%] mr-auto">
            <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase mb-1">Atelier Stylist</span>
            <div className="bg-luxury-charcoal/80 text-zinc-400 border border-zinc-800 p-3 text-xs rounded rounded-tl-none flex items-center gap-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-gold-light animate-bounce"></span>
              <span className="flex h-1.5 w-1.5 rounded-full bg-gold-light animate-bounce [animation-delay:0.2s]"></span>
              <span className="flex h-1.5 w-1.5 rounded-full bg-gold-light animate-bounce [animation-delay:0.4s]"></span>
              <span className="italic">Synthesizing design vision...</span>
            </div>
          </div>
        )}

        {errorText && (
          <div className="p-3 bg-red-950/20 border border-red-900/50 text-red-300 text-xs rounded flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{errorText}</span>
          </div>
        )}

        <div ref={endOfChatRef} />
      </div>

      {/* SUGGESTED PRESET CHIPS */}
      <div className="px-3 py-2 bg-luxury-charcoal/60 border-t border-zinc-900 shrink-0 select-none">
        <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest block mb-1">Inquire atelier on:</span>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none scroll-smooth">
          {presetQuestions.map((q, qidx) => (
            <button
              key={qidx}
              onClick={() => handleSendMessage(q)}
              className="px-2 py-1 text-[10px] bg-luxury-black hover:bg-zinc-800 border border-zinc-800 hover:border-gold-base/40 text-zinc-300 hover:text-gold-light whitespace-nowrap rounded font-sans transition cursor-pointer"
            >
              {q.substring(0, 36)}...
            </button>
          ))}
        </div>
      </div>

      {/* BOTTOM INPUT BAR */}
      <form onSubmit={handleSubmit} className="flex gap-2 p-3 bg-luxury-charcoal border-t border-zinc-900 shrink-0">
        <input
          type="text"
          value={userInput}
          disabled={loading}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Ask about drape lengths, beige silk, Travertine, Viola veins..."
          className="flex-1 bg-luxury-black border border-zinc-800 hover:border-zinc-700 focus:border-gold-base px-3 py-2 rounded text-xs text-white focus:outline-none placeholder-zinc-500 transition"
        />
        <button
          type="submit"
          disabled={loading || !userInput.trim()}
          className="p-2 px-3 bg-gold-base hover:bg-gold-light disabled:bg-zinc-800 text-luxury-black disabled:text-zinc-500 font-bold rounded transition cursor-pointer flex items-center justify-center shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
