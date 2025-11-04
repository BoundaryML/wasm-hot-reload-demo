import { usePlayground } from '@wasm-example/playground-common';

const App: React.FC = () => {
  const { code, setCode } = usePlayground();

  return (
    <main className="app">
      <header className="app__header">
        <h1>Standalone Playground</h1>
      </header>
      <section className="app__editor">
        <textarea
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Write some TypeScript here"
        />
      </section>
      <section className="app__preview">
        <pre>{code || '// Output preview will appear here'}</pre>
      </section>
    </main>
  );
};

export default App;
