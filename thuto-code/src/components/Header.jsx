import { LANGUAGES } from '../data/lessons';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

export default function Header({ activeLanguage, onLanguageChange, onRun, running, onMenuToggle }) {
  const { currentUser, logout } = useAuth();

  const initials = currentUser?.displayName
    ? currentUser.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : currentUser?.email?.[0]?.toUpperCase() || '?';

  return (
    <header className="header">
      <button className="menu-btn" onClick={onMenuToggle} aria-label="Open curriculum">
        <span className="hamburger">
          <span /><span /><span />
        </span>
      </button>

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

        <div className="user-menu">
          <div className="user-avatar" title={currentUser?.displayName || currentUser?.email}>
            {initials}
          </div>
          <div className="user-dropdown">
            <div className="user-dropdown-name">{currentUser?.displayName || 'Learner'}</div>
            <div className="user-dropdown-email">{currentUser?.email}</div>
            <button className="logout-btn" onClick={logout}>Sign Out</button>
          </div>
        </div>
      </div>
    </header>
  );
}
