import './LessonPanel.css';

function renderMarkdown(text) {
  return text
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) =>
      `<pre class="code-block${lang ? ` lang-${lang}` : ''}"><code>${escapeHtml(code.trimEnd())}</code></pre>`
    )
    .replace(/^\| (.+) \|$/gm, (_, row) => {
      const cells = row.split(' | ').map(c => `<td>${c}</td>`).join('');
      return `<tr>${cells}</tr>`;
    })
    .replace(/(<tr>.*<\/tr>\n?)+/gs, match => `<table>${match}</table>`)
    .replace(/^✓ (.+)$/gm, '<p class="check-item">✓ $1</p>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/gs, match => `<ul>${match}</ul>`)
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hpultc])(.*\S.*)$/gm, '<p>$1</p>')
    .replace(/<p><\/p>/g, '');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default function LessonPanel({ lesson, onLoadCode, onMarkDone, isDone }) {
  if (!lesson) {
    return (
      <div className="lesson-panel lesson-empty">
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h2>Welcome to Thuto Code!</h2>
          <p>Select a lesson from the sidebar to get started.</p>
          <div className="feature-grid">
            <div className="feature-card">
              <span>📖</span>
              <strong>Lessons</strong>
              <span>Learn concepts step by step</span>
            </div>
            <div className="feature-card">
              <span>✏️</span>
              <strong>Exercises</strong>
              <span>Practice what you learn</span>
            </div>
            <div className="feature-card">
              <span>▶</span>
              <strong>Run Code</strong>
              <span>See results instantly</span>
            </div>
            <div className="feature-card">
              <span>🤖</span>
              <strong>AI Tutor</strong>
              <span>Get help from our chatbot</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="lesson-panel">
      <div className="lesson-panel-header">
        <div className="lesson-meta">
          <span className={`lesson-type-badge type-${lesson.type}`}>
            {lesson.type === 'lesson' ? '📖 Lesson' :
             lesson.type === 'exercise' ? '✏️ Exercise' :
             lesson.type === 'quiz' ? '🧪 Quiz' : '🚀 Project'}
          </span>
        </div>
        <h1 className="lesson-title">{lesson.title}</h1>
      </div>

      <div
        className="lesson-content"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(lesson.content) }}
      />

      <div className="lesson-actions">
        {lesson.starterCode && (
          <button className="btn-load-code" onClick={() => onLoadCode(lesson.starterCode)}>
            <span>▶</span> Load Example Code
          </button>
        )}
        <button
          className={`btn-mark-done ${isDone ? 'done' : ''}`}
          onClick={onMarkDone}
        >
          {isDone ? '✓ Completed' : 'Mark as Done'}
        </button>
      </div>
    </div>
  );
}
