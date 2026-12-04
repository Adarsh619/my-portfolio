'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { useLenis } from 'lenis/react';
import { PROJECTS, asset } from '@/data/portfolio';
import { SectionHeading } from './ui';
import { useGo } from './useGo';
import Shot from './Shot';
import ProjectDrawer from './ProjectDrawer';

const ext = { target: '_blank', rel: 'noopener noreferrer' };
const host = (url) => (url ? new URL(url).host + (url.includes('github.com') ? new URL(url).pathname.split('/').slice(0, 3).join('/') : '') : '');
const TIERS = [
  ['internship', 'Internship work · Nexvia Technologies'],
  ['personal', 'Personal projects'],
  ['more', 'More builds']
];

function CaseRow({ p, onOpen }) {
  return (
    <article id={`p-${p.slug}`} className={`case case-${p.tier}`} data-reveal>
      <div className="browser">
        <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{host(p.liveUrl || p.codeUrl)}</span></div>
        <div className="shot-win"><Shot src={asset(p.images[0])} alt={`${p.name} screenshot`} /></div>
      </div>
      <div className="case-body">
        <p className="kicker">{p.year.replace(' · Live', '')}{p.liveUrl && <span className="live"><span className="dot pulse" aria-hidden="true" />Live</span>}</p>
        <h3>{p.name}</h3>
        <p className="case-title">{p.title}</p>
        <p className="case-desc">{p.tagline}</p>
        {p.metrics && (
          <dl className="metrics">
            {p.metrics.map(([v, l]) => <div key={l}><dt>{l}</dt><dd data-count>{v}</dd></div>)}
          </dl>
        )}
        <p className="stack">{p.tags.join(' · ')}</p>
        <div className="links">
          {p.liveUrl && <a href={p.liveUrl} {...ext}>Live site ↗</a>}
          {p.codeUrl && <a href={p.codeUrl} {...ext}>Code ↗</a>}
          <button onClick={onOpen}>Case study →</button>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState(null);
  const [current, setCurrent] = useState(PROJECTS[0].slug);
  const lenis = useLenis();
  const go = useGo();
  const total = PROJECTS.length;
  const live = PROJECTS.filter((p) => p.liveUrl).length;
  const tier = (t) => PROJECTS.map((p, i) => [p, i]).filter(([p]) => p.tier === t);

  // Highlight the project on screen in the sticky index.
  useEffect(() => {
    const els = PROJECTS.map((p) => document.getElementById(`p-${p.slug}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id.slice(2)); }),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock page scroll while the panel is open; keyboard controls.
  useEffect(() => {
    if (active === null) return;
    lenis?.stop();
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % total);
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + total) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lenis?.start();
    };
  }, [active, lenis, total]);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHeading num="01" title="Selected work" note={`${total} projects · ${live} live`} />
        <div className="work-layout">
          <nav className="work-index" aria-label="Projects">
            {TIERS.map(([t, label]) => (
              <div key={t}>
                <p>{label.split(' · ')[0]}</p>
                {tier(t).map(([p]) => (
                  <a key={p.slug} href={`#p-${p.slug}`} className={current === p.slug ? 'on' : ''}
                    onClick={(e) => { e.preventDefault(); go(`p-${p.slug}`); }}>
                    {p.title.includes(':') ? p.title.split(':')[0] : p.name}
                  </a>
                ))}
              </div>
            ))}
          </nav>

          <div className="work-list">
            {TIERS.slice(0, 2).map(([t, label]) => (
              <div key={t}>
                <h3 className="tier-head" data-reveal>{label}</h3>
                {tier(t).map(([p, i]) => <CaseRow key={p.slug} p={p} onOpen={() => setActive(i)} />)}
              </div>
            ))}
            <h3 className="tier-head" data-reveal>{TIERS[2][1]}</h3>
            <ul className="more-list" data-stagger>
              {tier('more').map(([p, i]) => (
                <li key={p.slug} id={`p-${p.slug}`}>
                  <button onClick={() => setActive(i)}>
                    <strong>{p.name}</strong>
                    <span>{p.tagline}</span>
                    <span className="mono">{p.tags.slice(0, 3).join(' · ')}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <ProjectDrawer
            key="drawer"
            project={PROJECTS[active]}
            index={active}
            total={total}
            onClose={() => setActive(null)}
            onPrev={() => setActive((i) => (i - 1 + total) % total)}
            onNext={() => setActive((i) => (i + 1) % total)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
