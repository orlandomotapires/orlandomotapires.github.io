import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { allEntries, usesTech, why, type Entry } from './data';
import { reducedMotion, useMedia, usePopover } from './hooks';
import { cls, usePageState } from './state';

const KIND_LABEL = { paper: 'Paper', thesis: 'Thesis', software: 'Software' } as const;

type Laid = Entry & { brick: NonNullable<Entry['brick']> };

/** Bricks per row; matches the --per values in the CSS. */
function usePerRow(): number {
  const phone = useMedia('(max-width: 559px)');
  const wide = useMedia('(min-width: 1200px)');
  return phone ? 3 : wide ? 4 : 5;
}

/**
 * The wall: one brick per entry with a `brick`, laid oldest first (bottom
 * row) in a running bond, newest row on top. Hovering, focusing or tapping a
 * brick opens a preview card under the wall and marks the entry on the page.
 */
export function Wall() {
  const per = usePerRow();
  const canHover = useMedia('(hover: hover)');
  const { tech, setPeek } = usePageState();
  const wrapRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const why_ = usePopover<HTMLSpanElement>();

  const bricks = useMemo(
    () =>
      allEntries
        .filter((e): e is Laid => !!e.brick)
        .map((e, order) => ({ e, order }))
        .sort((a, b) => (a.e.brick.date !== b.e.brick.date ? (a.e.brick.date < b.e.brick.date ? -1 : 1) : a.order - b.order))
        .map(({ e }) => e),
    [],
  );

  // The first lay is animated, brick by brick; later re-lays (when a
  // breakpoint changes the bricks per row) are not.
  const [laying, setLaying] = useState(() => !reducedMotion());
  useEffect(() => {
    if (!laying) return;
    const t = setTimeout(() => setLaying(false), (bricks.length + 1) * 55 + 650);
    return () => clearTimeout(t);
  }, [laying, bricks.length]);

  // Preview card: which brick, where its left edge is, and whether a tap
  // pinned it open (touch screens) rather than a hover or focus.
  const [preview, setPreview] = useState<{ id: string; x: number; pinned: boolean } | null>(null);
  const current = preview ? bricks.find((b) => b.id === preview.id) : undefined;

  useEffect(() => setPeek(preview?.id ?? null), [preview?.id, setPeek]);

  const show = (id: string, el: HTMLElement, pinned: boolean) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const x = el.getBoundingClientRect().left - wrap.getBoundingClientRect().left;
    setPreview({ id, x, pinned });
  };

  // Keep the card inside the wall's width, just under the wall.
  useLayoutEffect(() => {
    const card = cardRef.current, wrap = wrapRef.current, wall = wallRef.current;
    if (!card || !wrap || !wall || !preview) return;
    const max = wrap.clientWidth - card.offsetWidth;
    card.style.left = `${Math.max(0, Math.min(preview.x, max))}px`;
    card.style.top = `${wall.offsetTop + wall.offsetHeight + 8}px`;
  }, [preview, per]);

  // A pinned card closes on a tap elsewhere or Escape.
  useEffect(() => {
    if (!preview) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!wrapRef.current?.contains(t)) setPreview(null);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setPreview(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [preview]);

  const onBrickClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    // Touch: the first tap shows the card, a second tap on the same brick opens the entry.
    if (!canHover && !(preview?.id === id && preview.pinned)) {
      e.preventDefault();
      show(id, e.currentTarget, true);
    }
  };

  // Lay the cells into rows. Full rows are squared off with a half brick at
  // one end, alternating sides; the unfinished top row is shifted instead.
  type Cell = { type: 'brick'; b: Laid } | { type: 'next' } | { type: 'half' };
  const cells: Cell[] = [...bricks.map((b) => ({ type: 'brick' as const, b })), { type: 'next' }];
  const rows: { offset: boolean; cells: Cell[] }[] = [];
  for (let i = 0; i < cells.length; i += per) {
    const slice = cells.slice(i, i + per);
    const offset = (i / per) % 2 === 1;
    const full = slice.length === per;
    rows.push({
      offset: offset && !full,
      cells: offset && full ? [{ type: 'half' }, ...slice] : !offset && full ? [...slice, { type: 'half' }] : slice,
    });
  }

  let n = 0; // running index for the lay animation
  const renderCell = (c: Cell, key: number) => {
    const style = { '--i': n++ } as CSSProperties;
    if (c.type === 'half') return <span className="brick plain" aria-hidden="true" style={style} key={`h${key}`} />;
    if (c.type === 'next') return <span className="brick next" aria-hidden="true" style={style} key="next" />;
    const { b } = c;
    const dim = tech !== null && !usesTech(b, tech);
    return (
      <a
        key={b.id}
        className={cls('brick', b.brick.kind, dim && 'dim', preview?.id === b.id && 'active')}
        href={`#${b.id}`}
        aria-label={`${b.title} (${b.brick.date.slice(0, 4)})`}
        aria-describedby={preview?.id === b.id ? 'brick-card' : undefined}
        style={style}
        onMouseEnter={(e) => canHover && show(b.id, e.currentTarget, false)}
        onMouseLeave={() => canHover && setPreview((p) => (p?.pinned ? p : null))}
        onFocus={(e) => show(b.id, e.currentTarget, false)}
        onBlur={() => setPreview((p) => (p?.pinned ? p : null))}
        onClick={(e) => onBrickClick(e, b.id)}
      >
        <span className="brick-year">{b.brick.date.slice(0, 4)}</span>
        <span className="brick-title">{b.brick.short}</span>
      </a>
    );
  };

  return (
    <div className="wall-wrap" ref={wrapRef}>
      <nav className={cls('wall', laying && 'laying')} ref={wallRef} aria-label="My work so far, oldest at the bottom">
        {/* Built bottom-up, shown newest row on top. */}
        {rows
          .map((r, ri) => (
            <div className={cls('wall-row', r.offset && 'offset')} key={ri}>
              {r.cells.map((c, ci) => renderCell(c, ri * 10 + ci))}
            </div>
          ))
          .reverse()}
      </nav>

      {current && (
        <div
          className={cls('brick-card', preview?.pinned && 'pinned')}
          id="brick-card"
          ref={cardRef}
          role="tooltip"
        >
          <div className="card-meta">{KIND_LABEL[current.brick.kind]}, {current.brick.date.slice(0, 4)}</div>
          <div className="card-title">{current.title}</div>
          <p>{current.brick.line}</p>
          {preview?.pinned && <a href={`#${current.id}`} onClick={() => setPreview(null)}>Go to the entry</a>}
        </div>
      )}

      <div className="wall-foot">
        <ul className="wall-legend">
          <li><span className="swatch paper"></span>Paper</li>
          <li><span className="swatch thesis"></span>Thesis</li>
          <li><span className="swatch software"></span>Software</li>
        </ul>
        {/* The statement behind the wall, shown on hover, focus or tap. */}
        <span className={cls('more why', why_.open && 'open')} ref={why_.ref}>
          <button type="button" className="more-btn why-btn" aria-expanded={why_.open} onClick={why_.toggle}>Why a wall?</button>
          <span className="more-text">{why}</span>
        </span>
      </div>
    </div>
  );
}
