import { useEffect, useRef, useState } from "react";
import { X, Send } from "lucide-react";
import teacherImage from "../../assets/teacher.png";
import avatar from "../../assets/avatar.png";

const suggestions = [
  "What subjects does the teacher teach?",
  "How do I join Google Classroom?",
  "How can I contact the teacher?",
];

async function askGemini(message, messages) {
  const history = messages
    .filter((item) => item.sender === "user" || item.sender === "assistant")
    .map((item) => ({
      role: item.sender === "user" ? "user" : "model",
      text: item.text,
    }));

  const result = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, history }),
  });

  const responseText = await result.text();
  let data;

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error(
      "The chat server returned an invalid response. Run the site with `vercel dev` so the Gemini API route is available.",
    );
  }

  if (!result.ok) {
    throw new Error(
      data.error || "The Teacher Assistant is unavailable.",
    );
  }

  if (!data.reply) {
    throw new Error("The Teacher Assistant returned no reply.");
  }

  return data.reply;
}

function TeacherChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: "Hello! I’m your Teacher Assistant. Ask me about the teacher, subjects, or Google Classroom.",
    },
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (message = input) => {
    const question = message.trim();

    if (!question || isLoading) return;

    const currentMessages = messages;
    setMessages((items) => [...items, { sender: "user", text: question }]);
    setInput("");
    setIsLoading(true);

    try {
      const reply = await askGemini(question, currentMessages);
      setMessages((items) => [...items, { sender: "assistant", text: reply }]);
    } catch (error) {
      setMessages((items) => [
        ...items,
        {
          sender: "assistant",
          text: error.message,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-blue-800 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
                <img
                  src={avatar}
                  alt="Teacher Assistant"
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Teacher Assistant
                </h3>
                <p className="text-xs text-blue-100">Here to help you learn</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Teacher Assistant"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div
            className="h-[320px] bg-slate-50 p-4 overflow-y-auto space-y-3"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.sender}-${index}`}
                className={`flex items-start gap-2 ${
                  message.sender === "user" ? "justify-end" : ""
                }`}
              >
                {message.sender === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden shrink-0">
                    <img
                      src={avatar}
                      alt=""
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                    message.sender === "user"
                      ? "bg-blue-800 text-white rounded-tr-sm"
                      : "bg-white border border-slate-200 text-slate-700 rounded-tl-sm"
                  }`}
                >
                  <p className="text-sm leading-6 whitespace-pre-line">
                    {message.text}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden shrink-0">
                  <img src={avatar} alt="" className="w-10 h-10 object-contain" />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                  <p className="text-sm text-slate-500">Thinking...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="px-3 pt-3 bg-white border-t border-slate-200">
            <div className="flex gap-2 overflow-x-auto pb-3">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  disabled={isLoading}
                  className="shrink-0 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs text-blue-800 hover:bg-blue-100"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2 pb-3"
            >
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                disabled={isLoading}
                placeholder="Ask something..."
                aria-label="Ask the Teacher Assistant"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm text-slate-700 placeholder:text-slate-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="submit"
                disabled={isLoading}
                aria-label="Send message"
                className="w-10 h-10 rounded-xl bg-blue-800 text-white flex items-center justify-center hover:bg-blue-900 transition-colors shrink-0"
              >
                <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close Teacher Assistant" : "Open Teacher Assistant"}
        className="group relative w-20 h-24 flex items-end justify-center cursor-pointer"
      >
        {!isOpen && (
          <div className="absolute top-[-2px] right-[-2px] z-20">
            <div className="relative bg-white border-2 border-blue-800 rounded-full px-4 py-1.5 shadow-md flex items-center justify-center gap-1">
              <span className="chat-dot" />
              <span className="chat-dot chat-dot-delay-1" />
              <span className="chat-dot chat-dot-delay-2" />
            </div>
            <div className="absolute bottom-[-5px] left-[22px] w-3 h-3 bg-white border-r-2 border-b-2 border-blue-800 rotate-45" />
          </div>
        )}

        <div className="teacher-float relative z-10">
          <img
            src={teacherImage}
            alt="Teacher Assistant"
            className="w-24 h-24 object-contain drop-shadow-md transition-transform duration-200 group-hover:scale-105"
          />
        </div>
      </button>
    </div>
  );
}

export default TeacherChatbot;
