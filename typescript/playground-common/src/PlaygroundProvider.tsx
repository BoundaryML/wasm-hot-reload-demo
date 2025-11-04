'use client';

import { createContext, useContext, useMemo, useState } from 'react';

type PlaygroundContextValue = {
  code: string;
  setCode: (value: string) => void;
};

const PlaygroundContext = createContext<PlaygroundContextValue | undefined>(undefined);

export const PlaygroundProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [code, setCode] = useState<string>('');

  const value = useMemo<PlaygroundContextValue>(() => ({ code, setCode }), [code]);

  return <PlaygroundContext.Provider value={value}>{children}</PlaygroundContext.Provider>;
};

export const usePlayground = (): PlaygroundContextValue => {
  const context = useContext(PlaygroundContext);

  if (!context) {
    throw new Error('usePlayground must be used within a PlaygroundProvider');
  }

  return context;
};
