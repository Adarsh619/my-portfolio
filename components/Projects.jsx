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
const pad = (n) => String(n).padStart(2, '0');
const short = (p) => (p.title.includes(':') ? p.title.split(':')[0] : p.name);
const TIERS = [
  ['internship', 'Phase 1', 'Internship work · Nexvia Technologies'],
  ['personal', 'Phase 2', 'Personal projects'],
  ['more', 'Phase 3', 'More builds']
];
// Projects in the order they appear on the page, with their index in PROJECTS (for the detail panel).
const ORDER = TIERS.flatMap(([t]) => PROJECTS.map((p, i) => [p, i]).filter(([p]) => p.tier === t));

function CaseRow({ p, step, reached, onOpen }) {
  return (
    <article id={`p-${p.slug}`} className={`case case-${p.tier}${reached ? ' reached' : ''}`}>
      <span className="tl-node" aria-hidden="true">{pad(step)}</span>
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
  const [current, setCurrent] = useState(0);
  const lenis = useLenis();
  const go = useGo();
  const total = PROJECTS.length;
  const live = PROJECTS.filter((p) => p.liveUrl).length;

  // Track which project is on screen; it drives the timeline nodes and the side tracker.
  useEffect(() => {
    const els = ORDER.map(([p]) => document.getElementById(`p-${p.slug}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setCurrent(ORDER.findIndex(([p]) => `p-${p.slug}` === e.target.id)); }),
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

  let step = 0;
  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHeading num="01" title="Selected work" note={`${total} projects · ${live} live`} />
        <div className="work-layout">
          <nav className="work-index" aria-label="Project journey">
            <div className="wi-head"><span>Project journey</span><span className="wi-count">{pad(current + 1)} / {pad(total)}</span></div>
            <div className="wi-bar" aria-hidden="true"><span style={{ transform: `scaleX(${(current + 1) / total})` }} /></div>
            {TIERS.map(([t, phase, label]) => (
              <div key={t} className="wi-group">
                <p>{phase} · {label.split(' · ')[0]}</p>
                {ORDER.filter(([p]) => p.tier === t).map(([p]) => {
                  const i = ORDER.findIndex(([q]) => q.slug === p.slug);
                  return (
                    <a key={p.slug} href={`#p-${p.slug}`} className={i === current ? 'on' : i < current ? 'done' : ''}
                      aria-current={i === current ? 'step' : undefined}
                      onClick={(e) => { e.preventDefault(); go(`p-${p.slug}`); }}>
                      <span className="wi-num">{pad(i + 1)}</span>
                      <span className="wi-name">{short(p)}</span>
                      {p.liveUrl && <span className="wi-live" title="Live" />}
                    </a>
                  );
                })}
              </div>
            ))}
          </nav>

          <div className="timeline">
            <span className="tl-line" aria-hidden="true"><span className="tl-fill" /></span>
            {TIERS.map(([t, phase, label]) => (
              <div key={t} className="tl-phase">
                <h3 className="tier-head"><span className="phase-tag">{phase}</span>{label}</h3>
                {t !== 'more' ? (
                  ORDER.filter(([p]) => p.tier === t).map(([p, i]) => {
                    step += 1;
                    return <CaseRow key={p.slug} p={p} step={step} reached={step - 1 <= current} onOpen={() => setActive(i)} />;
                  })
                ) : (
                  <ul className="more-list">
                    {ORDER.filter(([p]) => p.tier === 'more').map(([p, i]) => {
                      step += 1;
                      return (
                        <li key={p.slug} id={`p-${p.slug}`} className={step - 1 <= current ? 'reached' : ''}>
                          <span className="tl-dot" aria-hidden="true" />
                          <button onClick={() => setActive(i)}>
                            <span className="more-num">{pad(step)}</span>
                            <strong>{p.name}</strong>
                            <span>{p.tagline}</span>
                            <span className="mono">{p.tags.slice(0, 3).join(' · ')}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            ))}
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
