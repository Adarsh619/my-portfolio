'use client';
import { Fragment } from 'react';
import { useGo } from './useGo';
import { PERSON, PROOF, asset } from '@/data/portfolio';

export default function Hero() {
  const go = useGo();
  // Cursor spotlight over the grid (CSS reads --mx/--my).
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <section id="top" className="hero" onPointerMove={onMove}>
      <div className="wrap hero-grid">
        <div>
          <p className="status" data-hero><span className="dot pulse" aria-hidden="true" />{PERSON.availability}</p>
          <h1 aria-label={PERSON.statement}>
            {PERSON.statement.split(' ').map((w, i) => (
              <Fragment key={i}><span className={`hw${i >= 7 ? ' hw-em' : ''}`} aria-hidden="true"><span>{w}</span></span>{' '}</Fragment>
            ))}
          </h1>
          <p className="lead" data-hero>{PERSON.headline}</p>
          <div className="actions" data-hero>
            <a className="btn btn-primary" href="#work" onClick={(e) => { e.preventDefault(); go('work'); }}>See selected work</a>
            <a className="btn" href="#contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Get in touch</a>
          </div>
        </div>
        <figure className="portrait" data-hero>
          <div className="portrait-frame"><img src={asset('/assets/portrait.jpg')} alt={PERSON.name} width={340} height={425} /></div>
          <figcaption className="portrait-chip"><span className="dot pulse" aria-hidden="true" />Open to roles</figcaption>
        </figure>
      </div>
      <div className="wrap">
        <dl className="proof">
          {PROOF.map(([v, l]) => (
            <div key={l}><dt>{l}</dt><dd data-count>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
