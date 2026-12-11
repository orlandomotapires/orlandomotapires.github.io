import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';

/** Tracks a media query, e.g. useMedia('(hover: hover)'). */
export function useMedia(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Popover state (author lists, "Why a wall?", Contact me). The text also shows
 * on hover and keyboard focus through CSS; a click pins it open, a click
 * elsewhere or Escape closes it.
 */
export function usePopover<T extends HTMLElement>() {
  const [open, setOpen] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (open && !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      const active = document.activeElement as HTMLElement | null;
      if (active && ref.current?.contains(active)) active.blur();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = !open;
    setOpen(next);
    // Closing by click: drop focus too, or focus-within would keep it shown.
    if (!next) e.currentTarget.blur();
  };

  return { open, setOpen, toggle, ref };
}

/**
 * Fades an element in the first time it scrolls into view. Anything already
 * on screen when the page loads is left alone, and so is everything when the
 * visitor prefers reduced motion.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !('IntersectionObserver' in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add('in');
        io.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
