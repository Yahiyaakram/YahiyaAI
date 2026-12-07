import { useState } from "react";

function ChatInput({ onSend, loading }) {
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!message.trim() || loading) return;

        onSend(message.trim());
        setMessage("");
    };

    return (
        <form className="chat-input-form" onSubmit={handleSubmit}>
            <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask anything..."
                rows="1"
                disabled={loading}
            />

            <button type="submit" disabled={loading || !message.trim()}>
                {loading ? "..." : "Send"}
            </button>
        </form>
    );
}

export default ChatInput;