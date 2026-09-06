import { useState, useEffect, useRef } from "react"
import { useForm } from "react-hook-form"
import axiosClient from "../utils/axios"
import { Send } from 'lucide-react'

function ChatAI({problem}) {
    const [messages, setMessages] = useState([]);
    const messagesEndRef = useRef(null);
    const { register, handleSubmit, reset, formState: {errors} } = useForm();

    const onSubmit = async (data) => {
        const userMessages = [...messages, {role:'user', parts:[{text: data.message}]}];
        setMessages(userMessages);
        reset();

        try {
            const response = await axiosClient.post("/ai/chat", {
                messages: userMessages,
                tittle: problem.tittle,
                description: problem.description,
                visibleTestCases: problem.visibleTestCases,
                initialCode: problem.initialCode
            });

            setMessages([...userMessages, {role:'model', parts:[{text: response.data.message}]}]);
        }
        catch (err) {
            console.error("Error: ", err);
            setMessages([...userMessages, {role:'model', parts:[{text: 'Sorry error occured.'}]}]);
        }
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="flex flex-col h-screen max-h-[80vh] min-h-125">
            {/*Display messages*/}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => (
                    <div 
                        key={index} 
                        className={`chat ${msg.role === "user" ? "chat-end" : "chat-start"}`}
                    >
                        <div className="chat-bubble bg-base-200 text-base-content">
                            {msg.parts[0].text}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            {/*Input box for message*/}
            <form 
                onSubmit={handleSubmit(onSubmit)} 
                className="sticky bottom-0 p-4 bg-base-100 border-t"
            >
                <div className="flex items-center">
                    <input 
                        placeholder="Ask me anything" 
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