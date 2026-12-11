import { Fragment, useEffect, useState } from 'react';
import { CV, GITHUB, LATTES, LINKEDIN, countUsing, skills } from './data';
import { usePopover } from './hooks';
import { cls, usePageState } from './state';
import { Wall } from './Wall';

export function Header() {
  return (
    <header className="intro">
      <img className="portrait" src="assets/img/profile-square.jpg" width={112} height={112} alt="Portrait of Orlando Mota Pires" />
      <div className="intro-text">
        <h1>Orlando Mota Pires</h1>
        <p className="role">Computer engineer working on hybrid quantum–classical algorithms, high-performance computing and machine learning.</p>
        <p className="seeking">I’m looking for a research position in quantum computing, machine learning or agentic AI solutions, and to continue my studies in a master’s programme.</p>
        <ul className="links">
          <li><Contact /></li>
          <li><a href={CV}>CV (PDF)</a></li>
          <li><a href={GITHUB}>GitHub</a></li>
          <li><a href={LINKEDIN}>LinkedIn</a></li>
          <li><a href={LATTES}>Lattes</a></li>
        </ul>
      </div>
      <Skills />
      <Wall />
    </header>
  );
}

/**
 * "Contact me": a panel with the address (to read or copy) and a ready-made
 * email. The address is put together here in pieces, so it is not written
 * out in the page for simple scrapers.
 */
function Contact() {
  const pop = usePopover<HTMLSpanElement>();
  const [copied, setCopied] = useState(false);
  // Stored reversed: the minifier folds plain pieces back into one string.
  const [user, domain, tld] = ['2002atomodnalro', 'liamg', 'moc'].map((p) => [...p].reverse().join(''));
  const address = `${user}@${domain}.${tld}`;
  const subject = 'Contact via your website';
  const body = 'Hello Orlando,\n\nI came across your website and would like to get in touch about \n\nBest regards,\n';
  const mailto = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const canCopy = typeof navigator !== 'undefined' && !!navigator.clipboard;

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <span className={cls('more contact', pop.open && 'open')} ref={pop.ref}>
      <button type="button" className="more-btn contact-btn" aria-expanded={pop.open} onClick={pop.toggle}>Contact me</button>
      <span className="more-text contact-panel">
        <span className="contact-row">
          <span className="contact-address">{address}</span>
          {canCopy && (
            <button
              type="button"
              className="contact-copy"
              onClick={() => navigator.clipboard.writeText(address).then(() => setCopied(true))}
            >{copied ? 'Copied' : 'Copy'}</button>
          )}
        </span>
        <a className="contact-write" href={mailto}>Write an email</a>
      </span>
    </span>
  );
}

/** Languages and tools. A skill that some entries use is a button that
 *  highlights them, like the tags on the entries. */
function Skills() {
  const { tech, setTech } = usePageState();
  return (
    <dl className="skills" aria-label="Languages and tools">
      {skills.map((group) => (
        <div key={group.label}>
          <dt>{group.label}</dt>
          <dd>
            {group.items.map((item, i) => {
              const n = countUsing(item);
              return (
                <Fragment key={item}>
                  {i > 0 && ', '}
                  {n > 0 ? (
                    <button
                      type="button"
                      className="skill"
                      aria-pressed={tech === item}
                      title={tech === item ? 'Show all work' : `Highlight the ${n} ${n === 1 ? 'entry' : 'entries'} that use ${item}`}
                      onClick={() => setTech(tech === item ? null : item)}
                    >{item}</button>
                  ) : item}
                </Fragment>
              );
            })}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Switches between light and dark and remembers the choice. Without a choice
 *  the page follows the system. */
export function ThemeToggle() {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const read = () => (root.dataset.theme ?? (system.matches ? 'dark' : 'light'));
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    const onChange = () => setTheme(read());
    system.addEventListener('change', onChange);
    return () => system.removeEventListener('change', onChange);
  });

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* private mode */ }
    setTheme(next);
  };

  const dark = theme === 'dark';
  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" /></svg>
      <span>{dark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  );
}
