import { useState } from 'react';
import './ProjectPanel.css';

function WelcomeScreen({ onSelectProject, projects }) {
  if (!projects || projects.length === 0) {
    return (
      <div className="project-welcome">
        <div className="project-welcome-icon">🚀</div>
        <h2>Build Apps</h2>
        <p>No projects available for this language yet. Switch to another language to see projects!</p>
      </div>
    );
  }

  return (
    <div className="project-welcome">
      <div className="project-welcome-icon">🚀</div>
      <h2>Build Real Apps</h2>
      <p>Put your skills to work with guided step-by-step projects.</p>
      <div className="project-cards">
        {projects.map(project => (
          <button
            key={project.id}
            className="project-card-btn"
            onClick={() => onSelectProject(project)}
          >
            <span className="project-card-icon">{project.icon}</span>
            <div className="project-card-info">
              <div className="project-card-title">{project.title}</div>
              <div className="project-card-desc">{project.description}</div>
            </div>
            <span className="project-card-steps">{project.steps.length} steps →</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProjectPanel({ projects, onLoadCode, onBack, projectProgress, onMarkStepDone }) {
  const [activeProject, setActiveProject] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  function handleSelectProject(project) {
    const savedStep = projectProgress?.[project.id] ?? 0;
    setActiveProject(project);
    setCurrentStep(savedStep);
    setCompleted(false);
    onLoadCode(project.steps[savedStep].code);
  }

  function handleBack() {
    setActiveProject(null);
    setCurrentStep(0);
    setCompleted(false);
  }

  function handleNextStep() {
    const nextStep = currentStep + 1;
    if (nextStep >= activeProject.steps.length) {
      setCompleted(true);
      onMarkStepDone?.(activeProject.id, currentStep);
    } else {
      onMarkStepDone?.(activeProject.id, currentStep);
      setCurrentStep(nextStep);
      onLoadCode(activeProject.steps[nextStep].code);
    }
  }

  function handleLoadStep(stepIndex) {
    setCurrentStep(stepIndex);
    onLoadCode(activeProject.steps[stepIndex].code);
  }

  if (!activeProject) {
    return (
      <div className="project-panel">
        <WelcomeScreen projects={projects} onSelectProject={handleSelectProject} />
      </div>
    );
  }

  const step = activeProject.steps[currentStep];
  const totalSteps = activeProject.steps.length;
  const progress = ((currentStep) / totalSteps) * 100;

  if (completed) {
    return (
      <div className="project-panel">
        <div className="project-complete">
          <div className="complete-medal">🏆</div>
          <h2>Project Complete!</h2>
          <p className="complete-name">{activeProject.icon} {activeProject.title}</p>
          <p className="complete-desc">You built a real {activeProject.language} project from scratch. Well done!</p>
          <div className="complete-actions">
            <button className="complete-back-btn" onClick={handleBack}>← Back to Projects</button>
            <button className="complete-restart-btn" onClick={() => { setCurrentStep(0); setCompleted(false); onLoadCode(activeProject.steps[0].code); }}>
              Restart Project
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-panel">
      <div className="project-header">
        <button className="project-back-btn" onClick={handleBack}>← Projects</button>
        <div className="project-header-info">
          <span className="project-header-icon">{activeProject.icon}</span>
          <span className="project-header-title">{activeProject.title}</span>
        </div>
      </div>

      <div className="project-progress-bar">
        <div className="project-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="step-nav">
        {activeProject.steps.map((s, i) => (
          <button
            key={i}
            className={`step-dot ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'done' : ''}`}
            onClick={() => handleLoadStep(i)}
            title={s.title}
          >
            {i < currentStep ? '✓' : i + 1}
          </button>
        ))}
      </div>

      <div className="project-content">
        <div className="step-counter">Step {currentStep + 1} of {totalSteps}</div>
        <h3 className="step-title">{step.title}</h3>

        <div className="step-instruction">
          {step.instruction.split('\n').map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {step.hints && step.hints.length > 0 && (
          <details className="step-hints">
            <summary>💡 Hints</summary>
            <ul>
              {step.hints.map((h, i) => <li key={i}>{h}</li>)}
            </ul>
          </details>
        )}
      </div>

      <div className="project-footer">
        <button
          className="load-step-btn"
          onClick={() => onLoadCode(step.code)}
        >
          ↩ Reload Step Code
        </button>
        <button className="next-step-btn" onClick={handleNextStep}>
          {currentStep + 1 < totalSteps ? `Next: ${activeProject.steps[currentStep + 1].title} →` : 'Finish Project 🎉'}
        </button>
      </div>
    </div>
  );
}
