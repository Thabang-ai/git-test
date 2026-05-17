import { LESSONS } from '../data/lessons';
import { QUIZZES } from '../data/quizzes';
import { PROJECTS } from '../data/projects';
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

export default function Sidebar({ activeLanguage, activeLesson, activeQuiz, activeProject, onSelectLesson, onSelectQuiz, onSelectProject, progress, open, onClose }) {
  const lessons = LESSONS[activeLanguage] || [];
  const quizzes = QUIZZES[activeLanguage] || [];
  const projects = PROJECTS[activeLanguage] || [];
  const allItems = [...lessons, ...quizzes];
  const doneCount = allItems.filter(item => progress[item.id]).length;

  return (
    <aside className={`sidebar${open ? ' open' : ''}`}>
      <div className="sidebar-header">
        <span className="sidebar-title">Curriculum</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="progress-badge">{doneCount}/{allItems.length}</span>
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">✕</button>
        </div>
      </div>
      {allItems.length > 0 && (
        <div className="sidebar-progress-bar">
          <div
            className="sidebar-progress-fill"
            style={{ width: `${(doneCount / allItems.length) * 100}%` }}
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

        {quizzes.length > 0 && (
          <>
            <div className="sidebar-section-label">Quizzes</div>
            {quizzes.map((quiz, index) => {
              const isActive = activeQuiz?.id === quiz.id;
              const isDone = progress[quiz.id];

              return (
                <button
                  key={quiz.id}
                  className={`lesson-item quiz-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                  onClick={() => onSelectQuiz(quiz)}
                >
                  <span className="lesson-num">{lessons.length + index + 1}</span>
                  <span className="lesson-info">
                    <span className="lesson-title-text">{quiz.title}</span>
                    <span className="lesson-type">🧪 Quiz</span>
                  </span>
                  {isDone && <span className="done-check">✓</span>}
                </button>
              );
            })}
          </>
        )}

        {projects.length > 0 && (
          <>
            <div className="sidebar-section-label">Projects</div>
            <button
              className={`lesson-item project-item ${activeProject ? 'active' : ''}`}
              onClick={() => onSelectProject()}
            >
              <span className="lesson-num" style={{ fontSize: '14px' }}>🚀</span>
              <span className="lesson-info">
                <span className="lesson-title-text">Build Apps</span>
                <span className="lesson-type">{projects.length} guided project{projects.length !== 1 ? 's' : ''}</span>
              </span>
            </button>
          </>
        )}

        {allItems.length === 0 && (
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
