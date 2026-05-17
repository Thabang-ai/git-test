import { useState, useCallback } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import LessonPanel from './components/LessonPanel';
import CodeEditor from './components/CodeEditor';
import OutputPanel from './components/OutputPanel';
import ChatPanel from './components/ChatPanel';
import QuizPanel from './components/QuizPanel';
import ProjectPanel from './components/ProjectPanel';
import AuthPage from './components/AuthPage';
import { useAuth } from './contexts/AuthContext';
import { LESSONS } from './data/lessons';
import { QUIZZES } from './data/quizzes';
import { PROJECTS } from './data/projects';
import './App.css';

const DEFAULT_CODE = {
  html: `<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>Start coding here...</p>
  </body>
</html>`,
  css: `/* Write your CSS here */
body {
  font-family: Arial, sans-serif;
  background: #f0f4f8;
  color: #333;
}

h1 {
  color: steelblue;
  text-align: center;
}`,
  javascript: `// Write your JavaScript here
console.log("Hello, World!");

// Try changing the page
document.addEventListener('DOMContentLoaded', () => {
  document.body.innerHTML = '<h1>JS is running!</h1>';
});`,
  python: `# Write your Python here
print("Hello, World!")

name = "Thabo"
print(f"Welcome, {name}!")`,
};

function buildIframeContent(code, language) {
  if (language === 'css') {
    return `<!DOCTYPE html><html><head><style>
      body { font-family: Arial, sans-serif; padding: 20px; }
      ${code}
    </style></head><body>
      <h1>CSS Preview</h1>
      <p>Your CSS is applied to this page.</p>
      <div class="box">A styled box</div>
      <button>A styled button</button>
    </body></html>`;
  }
  if (language === 'javascript') {
    return `<!DOCTYPE html><html><head></head><body>
      <div id="output" style="font-family:sans-serif;padding:16px"></div>
      <script>
        console.log = (...a) => { window.parent.postMessage({type:'log',level:'log',args:a.map(String)},'*'); };
        console.warn = (...a) => { window.parent.postMessage({type:'log',level:'warn',args:a.map(String)},'*'); };
        console.error = (...a) => { window.parent.postMessage({type:'log',level:'error',args:a.map(String)},'*'); };
        try { ${code} } catch(e) { window.parent.postMessage({type:'log',level:'error',args:['Error: '+e.message]},'*'); }
      <\/script>
    </body></html>`;
  }
  return code;
}

function EditorApp() {
  const [activeLanguage, setActiveLanguage] = useState('html');
  const [activeLesson, setActiveLesson] = useState(null);
  const [codeByLang, setCodeByLang] = useState(DEFAULT_CODE);
  const [iframeContent, setIframeContent] = useState(null);
  const [pyRunTrigger, setPyRunTrigger] = useState(0);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState({});
  const [activeRightPanel, setActiveRightPanel] = useState('preview');
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [showProject, setShowProject] = useState(false);
  const [projectProgress, setProjectProgress] = useState({});
  const [aiReviewMessage, setAiReviewMessage] = useState(null);

  // Mobile state
  const [mobilePanel, setMobilePanel] = useState('lesson');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const code = codeByLang[activeLanguage] || '';

  const handleCodeChange = useCallback((newCode) => {
    setCodeByLang(prev => ({ ...prev, [activeLanguage]: newCode }));
  }, [activeLanguage]);

  const handleLanguageChange = (lang) => {
    setActiveLanguage(lang);
    setActiveLesson(null);
    setActiveQuiz(null);
    setShowProject(false);
    setIframeContent(null);
    setSidebarOpen(false);
  };

  const handleSelectQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setActiveLesson(null);
    setShowProject(false);
    setSidebarOpen(false);
    setMobilePanel('lesson');
  };

  const handleSelectLesson = (lesson) => {
    setActiveLesson(lesson);
    setActiveQuiz(null);
    setShowProject(false);
    setSidebarOpen(false);
    setMobilePanel('lesson');
  };

  const handleSelectProject = () => {
    setShowProject(true);
    setActiveLesson(null);
    setActiveQuiz(null);
    setSidebarOpen(false);
    setMobilePanel('lesson');
  };

  const handleAskAI = (codeToReview) => {
    setCodeByLang(prev => ({ ...prev, [activeLanguage]: codeToReview }));
    setAiReviewMessage(`Please review my quiz code and help me fix it:\n\`\`\`\n${codeToReview}\n\`\`\``);
    setActiveRightPanel('chat');
    setMobilePanel('output');
  };

  const handleRun = useCallback(() => {
    const lang = activeLanguage;
    const currentCode = codeByLang[lang] || '';
    setRunning(true);
    setTimeout(() => setRunning(false), 800);
    if (lang === 'python') {
      setPyRunTrigger(t => t + 1);
    } else {
      setIframeContent(buildIframeContent(currentCode, lang));
    }
    setActiveRightPanel('preview');
    setMobilePanel('output');
  }, [activeLanguage, codeByLang]);

  const handleLoadCode = (starterCode) => {
    setCodeByLang(prev => ({ ...prev, [activeLanguage]: starterCode }));
    setMobilePanel('editor');
  };

  const handleMarkDone = () => {
    if (activeLesson) {
      setProgress(prev => ({ ...prev, [activeLesson.id]: true }));
      const lessons = LESSONS[activeLanguage] || [];
      const idx = lessons.findIndex(l => l.id === activeLesson.id);
      if (idx < lessons.length - 1) {
        setActiveLesson(lessons[idx + 1]);
      }
    }
  };

  const lessonPaneActive = mobilePanel === 'lesson';
  const editorPaneActive = mobilePanel === 'editor';
  const outputPaneActive = mobilePanel === 'output';

  return (
    <div className="app">
      <Header
        activeLanguage={activeLanguage}
        onLanguageChange={handleLanguageChange}
        onRun={handleRun}
        running={running}
        onMenuToggle={() => setSidebarOpen(v => !v)}
      />

      <div className="app-body">
        {/* Sidebar overlay for mobile */}
        <div
          className={`sidebar-overlay${sidebarOpen ? ' open' : ''}`}
          onClick={() => setSidebarOpen(false)}
        />

        <Sidebar
          activeLanguage={activeLanguage}
          activeLesson={activeLesson}
          activeQuiz={activeQuiz}
          activeProject={showProject}
          onSelectLesson={handleSelectLesson}
          onSelectQuiz={handleSelectQuiz}
          onSelectProject={handleSelectProject}
          progress={progress}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="main-area">
          <div className={`panel lesson-pane${lessonPaneActive ? ' panel-active' : ''}`}>
            {showProject ? (
              <ProjectPanel
                projects={PROJECTS[activeLanguage] || []}
                onLoadCode={handleLoadCode}
                projectProgress={projectProgress}
                onMarkStepDone={(projectId, step) => {
                  setProjectProgress(prev => ({ ...prev, [projectId]: step + 1 }));
                  setProgress(prev => ({ ...prev, [projectId]: true }));
                }}
              />
            ) : activeQuiz ? (
              <QuizPanel
                quiz={activeQuiz}
                onDone={() => {
                  setProgress(prev => ({ ...prev, [activeQuiz.id]: true }));
                  setActiveQuiz(null);
                }}
                onAskAI={handleAskAI}
              />
            ) : (
              <LessonPanel
                lesson={activeLesson}
                onLoadCode={handleLoadCode}
                onMarkDone={handleMarkDone}
                isDone={activeLesson ? !!progress[activeLesson.id] : false}
              />
            )}
          </div>

          <div className="resizer" />

          <div className={`panel editor-pane${editorPaneActive ? ' panel-active' : ''}`}>
            <CodeEditor
              code={code}
              language={activeLanguage}
              onChange={handleCodeChange}
              onRun={handleRun}
            />
          </div>

          <div className="resizer" />

          <div className={`panel right-pane${outputPaneActive ? ' panel-active' : ''}`}>
            <div className="right-tabs">
              <button
                className={`right-tab ${activeRightPanel === 'preview' ? 'active' : ''}`}
                onClick={() => setActiveRightPanel('preview')}
              >
                {activeLanguage === 'python' ? '📄 Output' : '🌐 Preview'}
              </button>
              <button
                className={`right-tab ${activeRightPanel === 'chat' ? 'active' : ''}`}
                onClick={() => setActiveRightPanel('chat')}
              >
                🤖 AI Tutor
              </button>
            </div>

            <div className="right-panel-content">
              {activeRightPanel === 'preview' ? (
                <OutputPanel
                  iframeContent={iframeContent}
                  language={activeLanguage}
                  pyCode={code}
                  pyRunTrigger={pyRunTrigger}
                />
              ) : (
                <ChatPanel
                  activeLesson={activeLesson}
                  userCode={code}
                  initialMessage={aiReviewMessage}
                  key={aiReviewMessage}
                />
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="mobile-nav">
        <button
          className={`mobile-nav-btn${lessonPaneActive ? ' active' : ''}`}
          onClick={() => setMobilePanel('lesson')}
        >
          <span className="mobile-nav-icon">📖</span>
          <span className="mobile-nav-label">Lesson</span>
        </button>
        <button
          className={`mobile-nav-btn${editorPaneActive ? ' active' : ''}`}
          onClick={() => setMobilePanel('editor')}
        >
          <span className="mobile-nav-icon">✏️</span>
          <span className="mobile-nav-label">Code</span>
        </button>
        <button
          className={`mobile-nav-btn${outputPaneActive ? ' active' : ''}`}
          onClick={() => setMobilePanel('output')}
        >
          <span className="mobile-nav-icon">🌐</span>
          <span className="mobile-nav-label">Output</span>
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  const { currentUser } = useAuth();
  return currentUser ? <EditorApp /> : <AuthPage />;
}
