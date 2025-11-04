import React from 'react';
import ReactDOM from 'react-dom/client';
import { PlaygroundProvider } from '@wasm-example/playground-common';
import App from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <PlaygroundProvider>
      <App />
    </PlaygroundProvider>
  </React.StrictMode>
);
