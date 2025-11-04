import { useCallback } from 'react';
import { usePlayground } from './PlaygroundProvider';

const containerStyles: React.CSSProperties = {
  gridColumn: '1 / -1',
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '1rem',
  width: '100%',
  minHeight: '320px'
};

const panelStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '0.75rem',
  border: '1px solid rgba(15, 23, 42, 0.12)',
  background: '#ffffff',
  overflow: 'hidden'
};

const headerStyles: React.CSSProperties = {
  padding: '0.75rem 1rem',
  fontWeight: 600,
  borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
  background: '#f8fafc'
};

const textareaStyles: React.CSSProperties = {
  flex: 1,
  padding: '1rem',
  fontFamily: '"Fira Code", "SFMono-Regular", Consolas, monospace',
  fontSize: '0.95rem',
  border: 'none',
  outline: 'none',
  resize: 'none'
};

const previewStyles: React.CSSProperties = {
  flex: 1,
  padding: '1rem',
  fontFamily: '"Fira Code", "SFMono-Regular", Consolas, monospace',
  fontSize: '0.95rem',
  background: '#0f172a',
  color: '#e2e8f0',
  margin: 0,
  whiteSpace: 'pre-wrap',
  overflowY: 'auto'
};

export const SplitPreview: React.FC = () => {
  const { code, setCode } = usePlayground();

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCode(event.target.value);
    },
    [setCode]
  );

  return (
    <section style={containerStyles}>
      <article style={panelStyles}>
        <header style={headerStyles}>Editor</header>
        <textarea
          spellCheck={false}
          value={code}
          onChange={handleChange}
          style={textareaStyles}
          placeholder="Start typing TypeScript here"
        />
      </article>
      <article style={panelStyles}>
        <header style={headerStyles}>Preview lorem ipsum</header>
        <pre style={previewStyles}>{code || '// Output preview will appear here'}</pre>
      </article>
    </section>
  );
};
