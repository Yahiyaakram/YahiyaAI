import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import ChatInput from "./ChatInput";

function ChatWindow({ messages, onSend, loading }) {
    return (
        <div className="chat-window">

            <header className="chat-header">
                <h2>Yahiya AI</h2>
                <span>Offline AI · Qwen 0.5B</span>
            </header>

            <div className="messages">
                {messages.length === 0 && (
                    <div className="welcome-message">
                        <h1>What can I help you with?</h1>
                        <p>Ask questions, generate text, or write code.</p>
                    </div>
                )}

                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`message ${msg.role}`}
                    >
                        <strong>
                            {msg.role === "user" ? "You" : "Yahiya AI"}
                        </strong>

                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {msg.content}
                        </ReactMarkdown>
                    </div>
                ))}

                {loading && (
                    <div className="loading-message">
                        Yahiya AI is thinking...
                    </div>
                )}
            </div>

            <ChatInput onSend={onSend} loading={loading} />

        </div>
    );
}

export default ChatWindow;