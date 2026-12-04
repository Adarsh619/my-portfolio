'use client';
import { useEffect, useState } from 'react';
import { NAV, PERSON, RESUME_URL } from '@/data/portfolio';
import { useGo } from './useGo';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const go = useGo();
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const jump = (e, id) => { e.preventDefault(); setOpen(false); go(id); };

  return (
    <header className="nav">
      <span className="progress" aria-hidden="true" />
      <div className="wrap nav-row">
        <a href="#top" className="nav-name" onClick={(e) => jump(e, 'top')}>{PERSON.name}</a>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''} onClick={(e) => jump(e, n.id)}>{n.label}</a>
          ))}
        </nav>
        <a className="btn btn-sm nav-resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume</a>
        <ThemeToggle />
        <button className="btn btn-sm nav-menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} onClick={(e) => jump(e, n.id)}>{n.label}</a>)}
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
        </nav>
      )}
    </header>
  );
}
