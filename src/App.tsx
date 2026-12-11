import { useEffect } from 'react';
import { CV, GITHUB, LINKEDIN, countUsing, featured, sections, type Section } from './data';
import { EntryView } from './Entry';
import { Header, ThemeToggle } from './Header';
import { useReveal } from './hooks';
import { PageStateProvider, cls, usePageState } from './state';

export default function App() {
  // The page is drawn after load, so jump to a #entry link once it exists.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <PageStateProvider>
      <main>
        <ThemeToggle />
        <Header />

        <section className="featured" aria-labelledby="featured-heading">
          <h2 id="featured-heading">Thesis and software</h2>
          <div className="entries">
            {featured.map((e) => <EntryView entry={e} key={e.id} />)}
          </div>
        </section>

        <div className="columns">
          {sections.map((s) => <Column section={s} key={s.id} />)}
        </div>

        <Footer />
      </main>
      <FilterBar />
    </PageStateProvider>
  );
}

function Column({ section }: { section: Section }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div className={`col ${section.col}`} ref={ref}>
      <section aria-labelledby={section.id}>
        <h2 id={section.id}>{section.heading}</h2>
        {section.entries.map((e) => <EntryView entry={e} key={e.id} />)}
      </section>
    </div>
  );
}

function Footer() {
  const ref = useReveal<HTMLElement>();
  return (
    <footer ref={ref}>
      <p>Find me on <a href={LINKEDIN}>LinkedIn</a> or <a href={GITHUB}>GitHub</a>, or download my <a href={CV}>CV</a>.</p>
    </footer>
  );
}

/** Says what the page is highlighting, with a way back to everything. */
function FilterBar() {
  const { tech, setTech } = usePageState();
  const n = tech ? countUsing(tech) : 0;
  return (
    <div className={cls('filter-bar', tech && 'on')} role="status">
      {tech && (
        <>
          <span>Highlighting {n} {n === 1 ? 'entry' : 'entries'} with <strong>{tech}</strong></span>
          <button type="button" onClick={() => setTech(null)}>Show all</button>
        </>
      )}
    </div>
  );
}
