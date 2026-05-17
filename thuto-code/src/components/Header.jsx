import { LANGUAGES } from '../data/lessons';
import './Header.css';

export default function Header({ activeLanguage, onLanguageChange, onRun, running }) {
  return (
    <header className="header">
      <div className="header-brand">
        <span className="brand-icon">{'</>'}</span>
        <span className="brand-name">Thuto Code</span>
        <span className="brand-tagline">Learn to Code</span>
      </div>

      <nav className="lang-tabs">
        {LANGUAGES.map((lang) => (
          <button
            key={lang.id}
            className={`lang-tab ${activeLanguage === lang.id ? 'active' : ''}`}
            onClick={() => onLanguageChange(lang.id)}
            style={{ '--lang-color': lang.color }}
          >
            <span className="lang-icon">{lang.icon}</span>
            <span className="lang-label">{lang.label}</span>
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <button
          className={`run-btn ${running ? 'running' : ''}`}
          onClick={onRun}
          disabled={running}
          title="Run code (Ctrl+Enter)"
        >
          {running ? (
            <><span className="spinner" /> Running...</>
          ) : (
            <><span className="run-icon">▶</span> Run</>
          )}
        </button>
      </div>
    </header>
  );
}
