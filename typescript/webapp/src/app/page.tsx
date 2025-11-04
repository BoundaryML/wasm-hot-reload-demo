'use client';

import Link from 'next/link';
import { SplitPreview } from '@wasm-example/playground-common';

const Page = () => (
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

export default Page;
