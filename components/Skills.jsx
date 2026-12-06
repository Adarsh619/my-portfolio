'use client';
import { useState } from 'react';
import { TECH, TECH_GROUPS, TECH_ALSO, asset } from '@/data/portfolio';
import { SectionHeading } from './ui';

/* Tech stack as one compact logo grid. The filter highlights a group without hiding anything,
   so every logo stays visible at a glance. Logos show in brand colour; black/white brands use the text colour. */
export default function Skills() {
  const [group, setGroup] = useState('All');
  const filtered = group !== 'All';

  return (
    <section id="skills" className="section">
      <div className="wrap">
      <div className="stack-head">
        <SectionHeading num="03" title="Tools I use" />
        <div className="stack-filters" role="group" aria-label="Highlight a group">
          {['All', ...TECH_GROUPS].map((g) => (
            <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>
          ))}
        </div>
      </div>

      <div data-reveal>
        {/* Two rows scroll right to left; each list is doubled so the loop is seamless. Hover pauses a row and lifts the tile. */}
        <div className={`stack-marquee${filtered ? ' filtered' : ''}`}>
          {[TECH.slice(0, Math.ceil(TECH.length / 2)), TECH.slice(Math.ceil(TECH.length / 2))].map((row, r) => (
            <ul key={r} className={`stack-row stack-row-${r}`}>
              {[...row, ...row].map((t, i) => (
                <li key={`${t.name}-${i}`} className={`stack-tile${t.group === group ? ' on' : ''}`} aria-hidden={i >= row.length || undefined}>
                  <i
                    className="stack-ico"
                    aria-hidden="true"
                    style={{ '--src': `url(${asset(`/icons/${t.icon}.svg`)})`, ...(t.brand ? { '--brand': t.brand } : {}) }}
                  />
                  <span>{t.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <p className="stack-also"><b>Also</b>{TECH_ALSO.join(' · ')}</p>
      </div>
      </div>
    </section>
  );
}
