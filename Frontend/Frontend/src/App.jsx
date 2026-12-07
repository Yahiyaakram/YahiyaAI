import { useState } from "react";
import Sidebar from "./Components/Sidebar";
import ChatWindow from "./Components/ChatWindow";
import api from "./Services/api";
import "./App.css";

function App() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSend = async (message) => {
        const updatedMessages = [
            ...messages,
            {
                role: "user",
                content: message
            }
        ];

        setMessages(updatedMessages);
        setLoading(true);

        try {
            const response = await api.post("/chat", {
                messages: updatedMessages
            });

            setMessages([
                ...updatedMessages,
                {
                    role: "assistant",
                    content: response.data.reply
                }
            ]);

        } catch (error) {
            console.error("Chat Error:", error);

            setMessages([
                ...updatedMessages,
                {
                    role: "assistant",
                    content: "Sorry, something went wrong. Please check your backend and Ollama."
                }
            ]);

        } finally {
            setLoading(false);
        }
    };

    const handleNewChat = () => {
        setMessages([]);
    };

    return (
        <div className="app-container">
            <Sidebar onNewChat={handleNewChat} />

            <ChatWindow
                messages={messages}
                onSend={handleSend}
                loading={loading}
            />
        </div>
    );
}

export default App;