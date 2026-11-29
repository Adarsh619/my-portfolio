'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SectionHeading, Reveal, Spotlight } from './ui';
import ScrollReveal from './ScrollReveal';
import { PERSON, STATS, NOW_BUILDING } from '@/data/portfolio';

export default function About() {
  const ref = useRef(null);

  useGSAP(
    () => {
      ref.current.querySelectorAll('[data-count]').forEach((el) => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: Number(el.dataset.count),
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => { el.textContent = Math.round(obj.v); }
        });
      });
    },
    { scope: ref }
  );

  return (
    <section id="about" className="section" ref={ref}>
      <div className="about-grid">
        <div>
          <SectionHeading title="Who I am." />
          <ScrollReveal text={PERSON.bio} />
        </div>
        <div>
          <div className="stats">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <Spotlight className="stat">
                  <b data-count={s.value}>0</b>
                  <span>{s.label}</span>
                </Spotlight>
              </Reveal>
            ))}
          </div>

          {NOW_BUILDING.length > 0 && <Reveal delay={0.3}>
            <div className="card now">
              <div className="now-head"><span className="now-pulse" aria-hidden="true" />Currently building</div>
              {NOW_BUILDING.map((p) => (
                <a key={p.name} className="now-item" href={p.url} target="_blank" rel="noopener noreferrer">
                  <div className="now-row">
                    <span className="now-name">{p.name}</span>
                    <span className={`now-tag${p.kind === 'Internship' ? ' now-tag-work' : ''}`}>{p.kind}</span>
                    <span className="now-arrow">Code →</span>
                  </div>
                  <p className="now-desc">{p.summary}</p>
                  <div className="now-stack">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
                </a>
              ))}
            </div>
          </Reveal>}
        </div>
      </div>
    </section>
  );
}
