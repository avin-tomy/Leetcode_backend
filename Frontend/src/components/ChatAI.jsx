import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import Markdown from "react-markdown";
import axiosClient from "../utils/axios";
import { Send } from "lucide-react";

function ChatAI({ problemId, code, language }) {
  const [messages, setMessages] = useState([]);
  const [pending, setPending] = useState(false);
  const messagesEndRef = useRef(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    // One request at a time: a second send would race the first and overwrite its reply.
    if (pending) return;
    const history = [...messages, { role: "user", parts: [{ text: data.message }] }];
    setMessages(history);
    setPending(true);
    reset();

    try {
      // The server loads the problem itself from problemId; we only send what's unique to this user.
      const response = await axiosClient.post("/ai/chat", {
        messages: history,
        problemId,
        code: code || "",
        language: language || "",
      });
      setMessages((prev) => [...prev, { role: "model", parts: [{ text: response.data.message }] }]);
    } catch (err) {
      console.error("Error: ", err);
      const errMsg = err.response?.data?.message || "Sorry, an error occurred while contacting the AI.";
      setMessages((prev) => [...prev, { role: "model", parts: [{ text: errMsg }], isError: true }]);
    } finally {
      setPending(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, pending]);

  return (
    <div className="flex flex-col h-screen max-h-[80vh] min-h-125">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-sm text-base-content/60">
            Ask for hints, debugging help, or an explanation of the approach. The assistant has this problem&apos;s context.
          </div>
        )}
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat ${msg.role === "user" ? "chat-end" : "chat-start"}`}
          >
            {msg.role === "user" || msg.isError ? (
              <div className={`chat-bubble whitespace-pre-wrap ${msg.isError ? "chat-bubble-error" : "bg-base-200 text-base-content"}`}>
                {msg.parts[0].text}
              </div>
            ) : (
              <div className="chat-bubble bg-base-200 text-base-content prose prose-sm max-w-none prose-pre:bg-base-300 prose-pre:text-base-content">
                <Markdown>{msg.parts[0].text}</Markdown>
              </div>
            )}
          </div>
        ))}
        {pending && (
          <div className="chat chat-start">
            <div className="chat-bubble bg-base-200 text-base-content">
              <span className="loading loading-dots loading-sm" aria-label="AI is thinking"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="sticky bottom-0 p-4 bg-base-100 border-t"
      >
        <div className="flex items-center">
          <input
            placeholder="Ask for a hint or debugging help..."
            className="input input-bordered flex-1"
            {...register("message", { required: true, minLength: 2 })}
          />
          <button
            type="submit"
            className="btn btn-ghost ml-2"
            disabled={pending || Boolean(errors.message)}
            aria-label="Send message"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatAI;
