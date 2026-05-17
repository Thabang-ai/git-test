import { LESSONS } from '../data/lessons';
import './Sidebar.css';

const TYPE_ICONS = {
  lesson: '📖',
  exercise: '✏️',
  quiz: '🧪',
  project: '🚀',
};

const TYPE_LABELS = {
  lesson: 'Lesson',
  exercise: 'Exercise',
  quiz: 'Quiz',
  project: 'Project',
};

export default function Sidebar({ activeLanguage, activeLesson, onSelectLesson, progress }) {
  const lessons = LESSONS[activeLanguage] || [];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-title">Curriculum</span>
        <span className="progress-badge">
          {lessons.filter(l => progress[l.id]).length}/{lessons.length}
        </span>
      </div>
      {lessons.length > 0 && (
        <div className="sidebar-progress-bar">
          <div
            className="sidebar-progress-fill"
            style={{ width: `${(lessons.filter(l => progress[l.id]).length / lessons.length) * 100}%` }}
          />
        </div>
      )}

      <div className="lesson-list">
        {lessons.map((lesson, index) => {
          const isActive = activeLesson?.id === lesson.id;
          const isDone = progress[lesson.id];

          return (
            <button
              key={lesson.id}
              className={`lesson-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
              onClick={() => onSelectLesson(lesson)}
            >
              <span className="lesson-num">{index + 1}</span>
              <span className="lesson-info">
                <span className="lesson-title-text">{lesson.title}</span>
                <span className="lesson-type">
                  {TYPE_ICONS[lesson.type]} {TYPE_LABELS[lesson.type]}
                </span>
              </span>
              {isDone && <span className="done-check">✓</span>}
            </button>
          );
        })}

        {lessons.length === 0 && (
          <div className="empty-lessons">
            <p>More lessons coming soon!</p>
          </div>
        )}
      </div>

      <div className="sidebar-footer">
        <div className="tip-box">
          <span className="tip-icon">💡</span>
          <span>Ask the chatbot for help with any lesson!</span>
        </div>
      </div>
    </aside>
  );
}
