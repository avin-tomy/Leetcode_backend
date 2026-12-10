import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import axiosClient from "../utils/axios";
import { Send } from "lucide-react";

function ChatAI({ problem, code, language }) {
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const userMessages = [...messages, { role: "user", parts: [{ text: data.message }] }];
    setMessages(userMessages);
    reset();

    try {
      const response = await axiosClient.post("/ai/chat", {
        messages: userMessages,
        title: problem.title,
        description: problem.description,
        visibleTestCases: problem.visibleTestCases,
        initialCode: problem.initialCode,
        code: code || "",
        language: language || "",
      });

      setMessages([...userMessages, { role: "model", parts: [{ text: response.data.message }] }]);
    } catch (err) {
      console.error("Error: ", err);
      const errMsg = err.response?.data?.message || "Sorry, an error occurred while contacting the AI.";
      setMessages([...userMessages, { role: "model", parts: [{ text: errMsg }] }]);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
            <div className="chat-bubble bg-base-200 text-base-content whitespace-pre-wrap">
              {msg.parts[0].text}
            </div>
          </div>
        ))}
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
            disabled={errors.message}
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatAI;
