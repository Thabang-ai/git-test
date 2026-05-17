import { useState } from 'react';
import './QuizPanel.css';

const STAGES = { INTRO: 'intro', MCQ: 'mcq', CODE: 'code', DONE: 'done' };

function MCQSection({ quiz, onComplete }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showExp, setShowExp] = useState(false);

  const q = quiz.questions[current];
  const total = quiz.questions.length;
  const isCorrect = selected === q.correct;

  function handleSelect(idx) {
    if (selected !== null) return;
    setSelected(idx);
    setShowExp(true);
  }

  function handleNext() {
    const newAnswers = [...answers, selected === q.correct];
    if (current + 1 < total) {
      setAnswers(newAnswers);
      setCurrent(c => c + 1);
      setSelected(null);
      setShowExp(false);
    } else {
      onComplete(newAnswers);
    }
  }

  const progress = ((current) / total) * 100;

  return (
    <div className="mcq-section">
      <div className="quiz-progress">
        <div className="quiz-progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <div className="quiz-counter">Question {current + 1} of {total}</div>

      <h3 className="quiz-question">{q.q}</h3>

      <div className="quiz-options">
        {q.options.map((opt, i) => {
          let cls = 'quiz-option';
          if (selected !== null) {
            if (i === q.correct) cls += ' correct';
            else if (i === selected) cls += ' wrong';
          }
          return (
            <button key={i} className={cls} onClick={() => handleSelect(i)}>
              <span className="option-letter">{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          );
        })}
      </div>

      {showExp && (
        <div className={`quiz-explanation ${isCorrect ? 'correct' : 'wrong'}`}>
          <strong>{isCorrect ? '✅ Correct!' : '❌ Not quite.'}</strong>
          <p>{q.explanation}</p>
          <button className="next-btn" onClick={handleNext}>
            {current + 1 < total ? 'Next Question →' : 'See Results →'}
          </button>
        </div>
      )}
    </div>
  );
}

function CodeChallenge({ challenge, language, onComplete, onAskAI }) {
  const [code, setCode] = useState(challenge.brokenCode);
  const [result, setResult] = useState(null);
  const [showSolution, setShowSolution] = useState(false);
  const [showHint, setShowHint] = useState(0);

  function checkCode() {
    const failures = [];
    for (const check of challenge.checks) {
      try {
        const fn = new Function('code', `return ${check.test.replace(/code\./g, 'code.').replace(/match\(/g, 'code.match(')}`);
        const passed = fn(code);
        if (!passed) failures.push(check.msg);
      } catch {
        try {
          const passed = eval(`(function(code) { return ${check.test}; })(${JSON.stringify(code)})`);
          if (!passed) failures.push(check.msg);
        } catch {
          failures.push(check.msg);
        }
      }
    }

    if (failures.length === 0) {
      setResult({ success: true });
    } else {
      setResult({ success: false, failures });
    }
  }

  return (
    <div className="code-challenge">
      <h3>Code Challenge</h3>
      <div className="challenge-instruction">
        <pre>{challenge.instruction}</pre>
      </div>

      <textarea
        className="challenge-editor"
        value={code}
        onChange={e => { setCode(e.target.value); setResult(null); }}
        rows={18}
        spellCheck={false}
      />

      <div className="challenge-actions">
        <button className="check-btn" onClick={checkCode}>Check My Code ✓</button>
        <button className="hint-btn" onClick={() => setShowHint(h => Math.min(h + 1, challenge.hints.length))}>
          💡 Hint ({showHint}/{challenge.hints.length})
        </button>
        <button className="solution-btn" onClick={() => setShowSolution(s => !s)}>
          {showSolution ? 'Hide Solution' : 'Show Solution'}
        </button>
      </div>

      {showHint > 0 && (
        <div className="hints-panel">
          {challenge.hints.slice(0, showHint).map((h, i) => (
            <div key={i} className="hint-item">💡 {h}</div>
          ))}
        </div>
      )}

      {result && (
        <div className={`check-result ${result.success ? 'success' : 'partial'}`}>
          {result.success ? (
            <>
              <strong>🎉 All checks passed! Great work!</strong>
              <button className="next-btn" onClick={onComplete}>
                Finish Quiz →
              </button>
            </>
          ) : (
            <>
              <strong>Almost there! A few things to fix:</strong>
              <ul>
                {result.failures.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
              <button className="ai-review-btn" onClick={() => onAskAI(code)}>
                🤖 Ask AI to Review My Code
              </button>
            </>
          )}
        </div>
      )}

      {showSolution && (
        <div className="solution-panel">
          <strong>Solution:</strong>
          <pre className="solution-code">{challenge.solution}</pre>
          <button className="load-solution-btn" onClick={() => { setCode(challenge.solution); setShowSolution(false); }}>
            Load into Editor
          </button>
        </div>
      )}
    </div>
  );
}

function ScoreScreen({ score, total, onRetry, onDone }) {
  const pct = Math.round((score / total) * 100);
  const medal = pct === 100 ? '🏆' : pct >= 80 ? '⭐' : pct >= 60 ? '✅' : '📚';
  const msg = pct === 100 ? 'Perfect score!' : pct >= 80 ? 'Excellent work!' : pct >= 60 ? 'Good job!' : 'Keep practising!';

  return (
    <div className="score-screen">
      <div className="score-medal">{medal}</div>
      <h2>{msg}</h2>
      <div className="score-number">{score}/{total}</div>
      <div className="score-pct">{pct}% correct</div>
      <div className="score-bar-wrap">
        <div className="score-bar" style={{ width: `${pct}%`, background: pct >= 80 ? '#38a169' : pct >= 60 ? '#3182ce' : '#e53e3e' }} />
      </div>
      <div className="score-actions">
        <button className="retry-btn" onClick={onRetry}>Retry MCQ</button>
        <button className="done-btn" onClick={onDone}>Continue Learning</button>
      </div>
    </div>
  );
}

export default function QuizPanel({ quiz, onDone, onAskAI }) {
  const [stage, setStage] = useState(STAGES.INTRO);
  const [mcqScore, setMcqScore] = useState(0);
  const [mcqTotal, setMcqTotal] = useState(0);

  function handleMCQComplete(answers) {
    const correct = answers.filter(Boolean).length;
    setMcqScore(correct);
    setMcqTotal(answers.length);
    if (quiz.codeChallenge) {
      setStage(STAGES.CODE);
    } else {
      setStage(STAGES.DONE);
    }
  }

  if (stage === STAGES.INTRO) {
    return (
      <div className="quiz-panel">
        <div className="quiz-intro">
          <div className="quiz-icon">🧪</div>
          <h2>{quiz.title}</h2>
          <div className="quiz-info">
            <span>📝 {quiz.questions.length} questions</span>
            {quiz.codeChallenge && <span>💻 1 code challenge</span>}
          </div>
          <p>Test your knowledge! You'll get instant feedback on each answer.</p>
          <button className="start-quiz-btn" onClick={() => setStage(STAGES.MCQ)}>
            Start Quiz →
          </button>
        </div>
      </div>
    );
  }

  if (stage === STAGES.MCQ) {
    return (
      <div className="quiz-panel">
        <MCQSection quiz={quiz} onComplete={handleMCQComplete} />
      </div>
    );
  }

  if (stage === STAGES.CODE) {
    return (
      <div className="quiz-panel">
        <div className="mcq-score-banner">
          MCQ Score: {mcqScore}/{mcqTotal} — Now for the code challenge!
        </div>
        <CodeChallenge
          challenge={quiz.codeChallenge}
          language={quiz.language}
          onComplete={() => setStage(STAGES.DONE)}
          onAskAI={onAskAI}
        />
      </div>
    );
  }

  if (stage === STAGES.DONE) {
    return (
      <div className="quiz-panel">
        <ScoreScreen
          score={mcqScore}
          total={mcqTotal}
          onRetry={() => setStage(STAGES.MCQ)}
          onDone={onDone}
        />
      </div>
    );
  }

  return null;
}
