import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import { Send, Sparkles } from "lucide-react";
import axiosClient from "../utils/axios";

const SUGGESTIONS = [
  "Give me a hint to get started",
  "What approach should I use?",
  "Why is my code failing?",
  "What's the time complexity of my code?",
];

function ChatAI({ problemId, code, language }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const endRef = useRef(null);

  const send = async (text) => {
    const content = text.trim();
    // One request at a time: a second send would race the first and overwrite its reply.
    if (!content || pending) return;
    const history = [...messages, { role: "user", parts: [{ text: content }] }];
    setMessages(history);
    setInput("");
    setPending(true);

    try {
      // The server loads the problem itself from problemId; we only send what's unique to this user.
      // Locally generated error bubbles are not part of the real conversation, so they're left out.
      const { data } = await axiosClient.post("/ai/chat", {
        messages: history.filter((m) => !m.isError),
        problemId,
        code: code || "",
        language: language || "",
      });
      setMessages((prev) => [...prev, { role: "model", parts: [{ text: data.message }] }]);
    } catch (err) {
      console.error("Error: ", err);
      const errMsg = err.response?.data?.message || "Sorry, an error occurred while contacting the AI.";
      setMessages((prev) => [...prev, { role: "model", parts: [{ text: errMsg }], isError: true }]);
    } finally {
      setPending(false);
    }
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, pending]);

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="mx-auto flex h-full max-w-sm flex-col items-center justify-center text-center">
            <div className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-primary/20 to-secondary/20 text-primary">
              <Sparkles size={22} />
            </div>
            <h3 className="mt-4 font-semibold">AI Tutor</h3>
            <p className="mt-1 text-sm text-base-content/60">
              Stuck? Ask for a hint, an approach, or help debugging. The tutor can see this problem and your current code.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" className="btn btn-sm rounded-full border-base-300 bg-base-100 font-normal hover:border-primary/60" onClick={() => send(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {messages.map((msg, index) =>
              msg.role === "user" ? (
                <div key={index} className="flex justify-end">
                  <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-content">
                    {msg.parts[0].text}
                  </div>
                </div>
              ) : (
                <div key={index} className="flex gap-3">
                  <div className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    <Sparkles size={14} />
                  </div>
                  {msg.isError ? (
                    <div className="pt-1 text-sm text-error">{msg.parts[0].text}</div>
                  ) : (
                    <div className="prose prose-sm min-w-0 max-w-none pt-0.5">
                      <Markdown>{msg.parts[0].text}</Markdown>
                    </div>
                  )}
                </div>
              )
            )}
            {pending && (
              <div className="flex gap-3">
                <div className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <Sparkles size={14} />
                </div>
                <span className="loading loading-dots loading-sm mt-1.5 text-base-content/50" aria-label="AI is thinking" />
              </div>
            )}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="border-t border-base-300 p-3">
        <div className="flex items-end gap-2 rounded-field border border-base-300 bg-base-200/50 p-2 transition-colors focus-within:border-primary">
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask the AI tutor…"
            className="field-sizing-content max-h-32 min-h-7 flex-1 resize-none bg-transparent px-1 py-1 text-sm outline-none"
            aria-label="Message the AI tutor"
          />
          <button type="submit" className="btn btn-primary btn-sm btn-square" disabled={pending || !input.trim()} aria-label="Send message">
            <Send size={15} />
          </button>
        </div>
        <p className="mt-1.5 px-1 text-[11px] text-base-content/40">Enter to send · Shift + Enter for a new line</p>
      </form>
    </div>
  );
}

export default ChatAI;
