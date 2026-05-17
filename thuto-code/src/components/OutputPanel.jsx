import { useEffect, useRef, useState } from 'react';
import './OutputPanel.css';

export default function OutputPanel({ iframeContent, language, pyCode, pyRunTrigger }) {
  const iframeRef = useRef(null);
  const [activeTab, setActiveTab] = useState('preview');
  const [consoleOutput, setConsoleOutput] = useState([]);
  const [pyOutput, setPyOutput] = useState('');
  const [pyLoading, setPyLoading] = useState(false);

  const isPython = language === 'python';

  // Load iframe content when it changes (HTML/CSS/JS runs)
  useEffect(() => {
    if (!iframeContent || isPython) return;
    const iframe = iframeRef.current;
    if (!iframe) return;
    setConsoleOutput([]);
    const blob = new Blob([iframeContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    iframe.src = url;
    setActiveTab('preview');
    const cleanup = setTimeout(() => URL.revokeObjectURL(url), 10000);
    return () => clearTimeout(cleanup);
  }, [iframeContent, isPython]);

  // Run Python when trigger changes
  useEffect(() => {
    if (!isPython || pyRunTrigger === 0) return;
    runPython(pyCode);
  }, [pyRunTrigger]); // eslint-disable-line react-hooks/exhaustive-deps

  function runPython(code) {
    setPyLoading(true);
    setActiveTab('console');
    setPyOutput('');

    const workerCode = `
      importScripts('https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js');
      let pyodide;
      async function init() {
        pyodide = await loadPyodide();
        pyodide.setStdout({ batched: (msg) => self.postMessage({ type: 'stdout', text: msg }) });
        pyodide.setStderr({ batched: (msg) => self.postMessage({ type: 'stderr', text: msg }) });
        self.postMessage({ type: 'ready' });
      }
      self.onmessage = async (e) => {
        if (e.data.type === 'run') {
          try {
            await pyodide.runPythonAsync(e.data.code);
          } catch(err) {
            self.postMessage({ type: 'error', text: err.message });
          }
          self.postMessage({ type: 'done' });
        }
      };
      init();
    `;

    const blobUrl = URL.createObjectURL(new Blob([workerCode], { type: 'text/javascript' }));
    const worker = new Worker(blobUrl);
    URL.revokeObjectURL(blobUrl);

    const lines = [];
    worker.onmessage = (e) => {
      if (e.data.type === 'ready') {
        worker.postMessage({ type: 'run', code });
      } else if (e.data.type === 'stdout') {
        lines.push(e.data.text);
        setPyOutput(lines.join('\n'));
      } else if (e.data.type === 'stderr' || e.data.type === 'error') {
        lines.push('ERROR: ' + e.data.text);
        setPyOutput(lines.join('\n'));
      } else if (e.data.type === 'done') {
        setPyLoading(false);
        if (lines.length === 0) setPyOutput('(No output)');
        worker.terminate();
      }
    };
    worker.onerror = (e) => {
      setPyOutput('Worker error: ' + e.message);
      setPyLoading(false);
      worker.terminate();
    };
  }

  // Listen for console messages from JS iframe
  useEffect(() => {
    function handleMessage(e) {
      if (e.data?.type === 'log') {
        const { level, args } = e.data;
        setConsoleOutput(prev => [...prev, { level, text: args.join(' ') }]);
        setActiveTab('console');
      }
    }
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const showEmpty = !iframeContent && !isPython;

  return (
    <div className="output-panel">
      <div className="output-tabs">
        <button
          className={`output-tab ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          {isPython ? '📄 Output' : '🌐 Preview'}
        </button>
        {!isPython && (
          <button
            className={`output-tab ${activeTab === 'console' ? 'active' : ''}`}
            onClick={() => setActiveTab('console')}
          >
            {'>'} Console
            {consoleOutput.length > 0 && (
              <span className="badge">{consoleOutput.length}</span>
            )}
          </button>
        )}
        {consoleOutput.length > 0 && (
          <button className="clear-btn" onClick={() => setConsoleOutput([])}>Clear</button>
        )}
      </div>

      <div className="output-content">
        {activeTab === 'preview' && (
          <>
            {isPython ? (
              <div className="python-output">
                {pyLoading && (
                  <div className="py-loading">
                    <span className="spinner dark" />
                    <span>Running Python...</span>
                  </div>
                )}
                {!pyLoading && pyOutput && <pre className="py-text">{pyOutput}</pre>}
                {!pyLoading && !pyOutput && (
                  <div className="no-output">
                    <p>Press <kbd>Run</kbd> to execute your Python code.</p>
                    <p className="note">Powered by Pyodide — first run loads the Python runtime (~10MB).</p>
                  </div>
                )}
              </div>
            ) : (
              <>
                {showEmpty && (
                  <div className="no-output" style={{ padding: '30px', textAlign: 'center' }}>
                    <p>Press <kbd>▶ Run</kbd> to see your code in action.</p>
                  </div>
                )}
                <iframe
                  ref={iframeRef}
                  className="preview-iframe"
                  style={{ display: showEmpty ? 'none' : 'block' }}
                  sandbox="allow-scripts"
                  title="Code Preview"
                />
              </>
            )}
          </>
        )}

        {activeTab === 'console' && (
          <div className="console-panel">
            {consoleOutput.length === 0 ? (
              <div className="no-output">
                <p>No output. Use <code>console.log()</code> to print values.</p>
              </div>
            ) : (
              consoleOutput.map((entry, i) => (
                <div key={i} className={`console-line level-${entry.level}`}>
                  <span className="console-prefix">
                    {entry.level === 'error' ? '✗' : entry.level === 'warn' ? '⚠' : '>'}
                  </span>
                  <span className="console-text">{entry.text}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
