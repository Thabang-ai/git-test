import { useState, useRef, useEffect } from 'react';
import './ChatPanel.css';

const QUICK_PROMPTS = [
  'Explain this lesson simply',
  'Show me another example',
  'What am I doing wrong?',
  'Give me a hint',
];

function MessageBubble({ msg }) {
  // Render code blocks specially
  const renderContent = (text) => {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const match = part.match(/```(\w+)?\n?([\s\S]*?)```/);
        const lang = match?.[1] || '';
        const code = match?.[2] || part.slice(3, -3);
        return (
          <pre key={i} className="chat-code-block">
            {lang && <span className="chat-code-lang">{lang}</span>}
            <code>{code}</code>
          </pre>
        );
      }
      // Inline formatting
      const formatted = part
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<code class="chat-inline-code">$1</code>')
        .replace(/\n/g, '<br>');
      return <span key={i} dangerouslySetInnerHTML={{ __html: formatted }} />;
    });
  };

  return (
    <div className={`chat-message ${msg.role}`}>
      <span className="msg-avatar">{msg.role === 'assistant' ? '🤖' : '👤'}</span>
      <div className="msg-bubble">
        {renderContent(msg.content)}
        {msg.streaming && <span className="typing-cursor" />}
      </div>
    </div>
  );
}

export default function ChatPanel({ activeLesson, userCode, initialMessage }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hi! I'm **Thuto**, your AI coding tutor. I'm here to help you learn HTML, CSS, JavaScript, and Python.\n\nSelect a lesson and ask me anything — I can explain concepts, review your code, or give you hints when you're stuck! 🚀`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [serverOk, setServerOk] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const sentInitial = useRef(false);

  // Check server health on mount
  useEffect(() => {
    fetch('http://localhost:3001/api/health')
      .then(r => r.json())
      .then(() => setServerOk(true))
      .catch(() => setServerOk(false));
  }, []);

  // Auto-send initialMessage when provided (e.g., AI code review from quiz)
  useEffect(() => {
    if (initialMessage && !sentInitial.current) {
      sentInitial.current = true;
      sendMessage(initialMessage);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMessage]);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function sendMessage(text) {
    const userText = text.trim();
    if (!userText || loading) return;

    const userMsg = { role: 'user', content: userText };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput('');
    setLoading(true);

    // Add empty assistant message for streaming
    const assistantMsg = { role: 'assistant', content: '', streaming: true };
    setMessages([...history, assistantMsg]);

    try {
      const res = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.map(m => ({ role: m.role, content: m.content })),
          lesson: activeLesson,
          userCode,
        }),
      });

      if (!res.ok) throw new Error('Server error ' + res.status);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6);
          if (data === '[DONE]') break;
          try {
            const parsed = JSON.parse(data);
            if (parsed.text) {
              accumulated += parsed.text;
              setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = {
                  role: 'assistant',
                  content: accumulated,
                  streaming: true,
                };
                return updated;
              });
            } else if (parsed.error) {
              accumulated = 'Sorry, there was an error: ' + parsed.error;
            }
          } catch {}
        }
      }

      // Finalize message (remove streaming cursor)
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: 'assistant', content: accumulated };
        return updated;
      });
    } catch (err) {
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: 'assistant',
          content: serverOk === false
            ? '⚠️ The AI server is not running. Start it with `cd server && npm run dev` and add your API key to `server/.env`.'
            : 'Sorry, something went wrong: ' + err.message,
        };
        return updated;
      });
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <span className="chat-avatar-large">🤖</span>
        <div>
          <div className="chat-title">Thuto AI Tutor</div>
          <div className="chat-subtitle">
            {activeLesson ? `Helping with: ${activeLesson.title}` : 'Ask me anything!'}
          </div>
        </div>
        <span className={`chat-status-dot ${serverOk === true ? 'online' : serverOk === false ? 'offline' : 'checking'}`} title={serverOk === true ? 'Server online' : serverOk === false ? 'Server offline' : 'Checking...'} />
      </div>

      {serverOk === false && (
        <div className="server-warning">
          <strong>⚠️ AI server not running.</strong> Start it with:
          <code>cd server && npm run dev</code>
        </div>
      )}

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} />
        ))}
        {loading && messages[messages.length - 1]?.role === 'assistant' && messages[messages.length - 1]?.content === '' && (
          <div className="thinking">
            <span className="dot" /><span className="dot" /><span className="dot" />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="quick-prompts">
        {QUICK_PROMPTS.map(p => (
          <button key={p} className="quick-prompt-btn" onClick={() => sendMessage(p)} disabled={loading}>
            {p}
          </button>
        ))}
      </div>

      <div className="chat-input-area">
        <textarea
          ref={inputRef}
          className="chat-input"
          placeholder="Ask Thuto a question... (Enter to send)"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          rows={2}
        />
        <button
          className="chat-send"
          onClick={() => sendMessage(input)}
          disabled={loading || !input.trim()}
        >
          {loading ? <span className="spinner dark-sm" /> : '↑'}
        </button>
      </div>
    </div>
  );
}
