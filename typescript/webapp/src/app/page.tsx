'use client';

import Link from 'next/link';
import { PlaygroundProvider, SplitPreview } from '@wasm-example/playground-common';

const PlaygroundView = () => (
  <main>
    <header>
      <h1>Web Playground</h1>
      <p>
        Shared logic lives in <code>@wasm-example/playground-common</code>. Head over to the{' '}
        <Link href="https://vitejs.dev/">Vite app</Link> to see it in action there too.
      </p>
    </header>
    <SplitPreview />
  </main>
);

const Page = () => (
  <PlaygroundProvider>
    <PlaygroundView />
  </PlaygroundProvider>
);

export default Page;
