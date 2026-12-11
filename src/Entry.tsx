import { Fragment, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { usesTech, type Authors, type Entry, type Media } from './data';
import { usePopover } from './hooks';
import { cls, usePageState } from './state';

export function EntryView({ entry }: { entry: Entry }) {
  const { tech, peek } = usePageState();
  const uses = tech ? usesTech(entry, tech) : false;
  return (
    <article
      className={cls('entry', tech && (uses ? 'hit' : 'dim'), peek === entry.id && 'peek')}
      id={entry.id}
    >
      {entry.media && <Pictures media={entry.media} />}
      <div className="when">{entry.when}</div>
      <div className="what">
        <h3 lang={entry.lang}>{entry.title}</h3>
        {entry.authors && <AuthorList authors={entry.authors} />}
        {entry.org && <p className="org">{entry.org}</p>}
        {entry.meta && <p className="meta">{entry.meta}</p>}
        {entry.desc && <Description id={`${entry.id}-desc`}>{entry.desc}</Description>}
        {entry.tech && <TechTags tags={entry.tech} />}
        {entry.refs && (
          <ul className="refs">
            {entry.refs.map((r) => <li key={r.href}><a href={r.href}>{r.label}</a></li>)}
          </ul>
        )}
      </div>
    </article>
  );
}

/** One picture per theme; recordings fall back to a still image for reduced motion. */
function Pictures({ media }: { media: Media }) {
  return (
    <div className="media">
      {(['light', 'dark'] as const).map((theme) => {
        const pic = media[theme];
        return (
          <picture className={`only-${theme}`} key={theme}>
            {pic.still && <source media="(prefers-reduced-motion: reduce)" srcSet={pic.still} />}
            <img
              className={cls('shot', pic.onWhite && 'on-white')}
              src={pic.src}
              width={media.width}
              height={media.height}
              loading="lazy"
              alt={media.alt}
            />
          </picture>
        );
      })}
    </div>
  );
}

/** Author list with my name in bold; long lists are shortened around it, with
 *  the full list behind the "…" buttons. */
function AuthorList({ authors }: { authors: Authors }) {
  const pop = usePopover<HTMLSpanElement>();
  const { names, me } = authors;
  const name = (i: number) => (i === me ? <strong>{names[i]}</strong> : names[i]);

  if (!authors.short) {
    return (
      <p className="authors">
        {names.map((_, i) => <Fragment key={i}>{i > 0 && ', '}{name(i)}</Fragment>)}
      </p>
    );
  }

  const dots = (
    <button
      type="button"
      className="more-btn dots"
      aria-expanded={pop.open}
      aria-label={`Show all ${names.length} authors`}
      onClick={pop.toggle}
    >…</button>
  );
  return (
    <p className="authors">
      <span className={cls('more', pop.open && 'open')} ref={pop.ref}>
        {me === 0 ? <>{name(0)}, {dots}</> : <>{name(0)}, {dots}, {name(me)}{me < names.length - 1 && <>, {dots}</>}</>}
        <span className="more-text">
          {names.map((_, i) => <Fragment key={i}>{i > 0 && ', '}{name(i)}</Fragment>)}
        </span>
      </span>
    </p>
  );
}

/**
 * A description shown as two lines that open in place. The toggle only
 * appears when the text is longer than that.
 */
function Description({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState({ short: 0, full: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const short = Math.ceil(parseFloat(getComputedStyle(el).lineHeight) * 2);
      const full = el.scrollHeight;
      setSize((s) => (s.short === short && s.full === full ? s : { short, full }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const long = size.full > size.short + 2;
  return (
    <>
      <div
        ref={ref}
        id={id}
        className={cls('desc', long && !open && 'clamped')}
        style={long ? { maxHeight: open ? size.full : size.short } : undefined}
      >
        <p>{children}</p>
      </div>
      {long && (
        <button
          type="button"
          className="desc-toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Show less' : 'Read more'}
        </button>
      )}
    </>
  );
}

/** The three technologies a project used most. Each tag filters the page. */
function TechTags({ tags }: { tags: string[] }) {
  const { tech, setTech } = usePageState();
  return (
    <ul className="tech" aria-label="Technologies">
      {tags.map((t) => (
        <li key={t}>
          <button
            type="button"
            className="tag"
            aria-pressed={tech === t}
            title={tech === t ? 'Show all work' : `Highlight work that uses ${t}`}
            onClick={() => setTech(tech === t ? null : t)}
          >{t}</button>
        </li>
      ))}
    </ul>
  );
}
