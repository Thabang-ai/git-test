import './ChatPanel.css';

export default function ChatPanel() {
  return (
    <div className="chat-panel">
      <div className="chat-header">
        <span className="chat-avatar">🤖</span>
        <div>
          <div className="chat-title">Thuto AI Tutor</div>
          <div className="chat-subtitle">Coming in Phase 2</div>
        </div>
        <span className="chat-status">Soon</span>
      </div>

      <div className="chat-messages">
        <div className="chat-message bot">
          <span className="msg-avatar">🤖</span>
          <div className="msg-bubble">
            <p>Hi! I'm <strong>Thuto</strong>, your AI coding tutor.</p>
            <p>In the next phase, I'll be able to:</p>
            <ul>
              <li>Answer questions about lessons</li>
              <li>Explain your code errors</li>
              <li>Give hints for exercises</li>
              <li>Review your work</li>
            </ul>
            <p>For now, explore the lessons in the sidebar!</p>
          </div>
        </div>
      </div>

      <div className="chat-input-area disabled">
        <input
          type="text"
          placeholder="Chat coming in Phase 2..."
          disabled
          className="chat-input"
        />
        <button className="chat-send" disabled>Send</button>
      </div>
    </div>
  );
}
