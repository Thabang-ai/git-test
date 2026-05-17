import { useEffect, useRef } from 'react';
import { EditorState } from '@codemirror/state';
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
} from '@codemirror/view';
import { defaultKeymap, indentWithTab, history, historyKeymap } from '@codemirror/commands';
import { indentOnInput, bracketMatching, foldGutter, syntaxHighlighting, defaultHighlightStyle } from '@codemirror/language';
import { closeBrackets, autocompletion, closeBracketsKeymap } from '@codemirror/autocomplete';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import './CodeEditor.css';

const LANGUAGE_EXTENSIONS = {
  html: () => html(),
  css: () => css(),
  javascript: () => javascript(),
  python: () => python(),
};

const darkTheme = EditorView.theme({
  '&': {
    height: '100%',
    fontSize: '13.5px',
    fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
    background: '#0d1117',
    color: '#e6edf3',
  },
  '.cm-scroller': { overflow: 'auto', lineHeight: '1.7' },
  '.cm-content': { padding: '12px 0', caretColor: '#58a6ff' },
  '.cm-line': { padding: '0 16px' },
  '.cm-cursor': { borderLeftColor: '#58a6ff' },
  '.cm-gutters': {
    background: '#161b22',
    borderRight: '1px solid #30363d',
    color: '#484f58',
    minWidth: '40px',
  },
  '.cm-gutterElement': { padding: '0 8px 0 4px' },
  '.cm-activeLineGutter': { background: '#1c2128', color: '#8b949e' },
  '.cm-activeLine': { background: '#1c2128' },
  '.cm-selectionBackground, ::selection': { background: '#264f78 !important' },
  '.cm-matchingBracket': { background: '#3d4450', outline: '1px solid #58a6ff' },
  '.cm-foldPlaceholder': { background: '#30363d', border: 'none', color: '#8b949e' },
}, { dark: true });

const syntaxColors = syntaxHighlighting(defaultHighlightStyle, { fallback: true });

export default function CodeEditor({ code, language, onChange, onRun }) {
  const containerRef = useRef(null);
  const viewRef = useRef(null);
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRun);

  onChangeRef.current = onChange;
  onRunRef.current = onRun;

  useEffect(() => {
    if (!containerRef.current) return;

    const langExt = LANGUAGE_EXTENSIONS[language]?.() || javascript();

    const runKeymap = keymap.of([
      { key: 'Ctrl-Enter', run: () => { onRunRef.current?.(); return true; } },
      { key: 'Mod-Enter', run: () => { onRunRef.current?.(); return true; } },
    ]);

    const state = EditorState.create({
      doc: code,
      extensions: [
        history(),
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightActiveLine(),
        foldGutter(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        autocompletion(),
        syntaxColors,
        darkTheme,
        langExt,
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
        runKeymap,
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current?.(update.state.doc.toString());
          }
        }),
        EditorState.tabSize.of(2),
      ],
    });

    const view = new EditorView({ state, parent: containerRef.current });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [language]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync external code changes without recreating the editor
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== code) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: code },
      });
    }
  }, [code]);

  return (
    <div className="editor-wrapper">
      <div className="editor-toolbar">
        <span className="editor-lang-label">{language.toUpperCase()}</span>
        <span className="editor-hint">Ctrl+Enter to run</span>
      </div>
      <div ref={containerRef} className="editor-container" />
    </div>
  );
}
