import { SplitPreview } from '@wasm-example/playground-common';

const App: React.FC = () => (
  <main className="app">
    <header className="app__header">
      <h1>Standalone Playground</h1>
      <p>Shared UI components and state management come from the common package.</p>
    </header>
    <SplitPreview />
  </main>
);

export default App;
