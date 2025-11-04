'use client';

import Link from 'next/link';
import { PlaygroundProvider, usePlayground } from '@wasm-example/playground-common';

const PlaygroundView = () => {
  const { code, setCode } = usePlayground();

  return (
    <main>
      <header>
        <h1>Web Playground</h1>
        <p>
          Shared logic lives in <code>@wasm-example/playground-common</code>. Head over to the{' '}
          <Link href="https://vitejs.dev/">Vite app</Link> to see it in action there too.
        </p>
      </header>
      <section>
        <h2>Editor</h2>
        <textarea
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Type your TypeScript here"
        />
      </section>
      <section>
        <h2>Preview</h2>
        <pre>{code || '// Output preview will appear here'}</pre>
      </section>
    </main>
  );
};

const Page = () => (
  <PlaygroundProvider>
    <PlaygroundView />
  </PlaygroundProvider>
);

export default Page;
