import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/**
 * Shared page state:
 * - tech: the technology picked from a tag or the skills list; entries and
 *   bricks that use it stay bright, the rest fade.
 * - peek: the entry whose brick is being previewed on the wall.
 */
interface PageState {
  tech: string | null;
  setTech: (tech: string | null) => void;
  peek: string | null;
  setPeek: (id: string | null) => void;
}

const Ctx = createContext<PageState | null>(null);

export function PageStateProvider({ children }: { children: ReactNode }) {
  const [tech, setTech] = useState<string | null>(null);
  const [peek, setPeek] = useState<string | null>(null);

  // Escape clears the filter.
  useEffect(() => {
    if (!tech) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setTech(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [tech]);

  return <Ctx.Provider value={{ tech, setTech, peek, setPeek }}>{children}</Ctx.Provider>;
}

export function usePageState(): PageState {
  const value = useContext(Ctx);
  if (!value) throw new Error('usePageState outside PageStateProvider');
  return value;
}

export const cls = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ');
