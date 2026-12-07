
function Sidebar({ onNewChat }) {
    return (
        <aside className="sidebar">
            <div className="sidebar-top">
                <div className="brand-logo">
                    <div className="logo-icon">Y</div>
                    <div className="brand-text">
                        <h2>Yahiya<span>AI</span></h2>
                        <p>YOUR AI ASSISTANT</p>
                    </div>
                </div>

                <button onClick={onNewChat}>
                    + New Chat
                </button>
            </div>

            <div className="sidebar-bottom">
                <p>Offline AI Assistant</p>
                <span>Powered by Ollama</span>
            </div>
        </aside>
    );
}

export default Sidebar;
