'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/* All page motion in one place. Hero: words rise from a mask, then the rest fades up.
   On scroll: section rules draw in, blocks fade up, screenshots unfold, numbers count up,
   screenshots drift slightly. A progress bar tracks reading position.
   Nothing runs with reduced motion; content is visible without JavaScript. */
const num = /^([\d,]*\.?\d+)(%?)$/;

function countUp(el) {
  const m = el.textContent.trim().match(num);
  if (!m) return;
  const end = parseFloat(m[1].replace(/,/g, ''));
  const decimals = (m[1].split('.')[1] || '').length;
  const fmt = (v) => v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + m[2];
  const o = { v: 0 };
  el.textContent = fmt(0);
  gsap.to(o, {
    v: end, duration: 1.4, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top bottom', once: true },
    onUpdate: () => { el.textContent = fmt(o.v); }
  });
}

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.hw > span', { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.04 })
        .fromTo('[data-hero]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, '-=0.5');

      gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

      gsap.utils.toArray('.sec-line').forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      // Work timeline: the rail fills with scroll; each project slides in from the right as it is reached.
      gsap.utils.toArray('.timeline').forEach((tl) => {
        gsap.to(tl.querySelector('.tl-fill'), { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 55%', end: 'bottom 55%', scrub: 0.4 } });
      });
      gsap.utils.toArray('.case, .more-list li, .tier-head').forEach((el) => {
        gsap.from(el, { opacity: 0, x: 48, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, { opacity: 0, y: 24, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray('[data-stagger]').forEach((list) => {
        gsap.from(list.children, { opacity: 0, y: 14, duration: 0.45, stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: list, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray('.browser .shot-win').forEach((win) => {
        gsap.fromTo(win, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: win, start: 'top 85%', once: true } });
        gsap.fromTo(win.querySelector('.shot'), { yPercent: 4 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: win, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray('[data-count]').forEach(countUp);
    });
    // Screenshots load lazily and change page height; re-measure once everything is in.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => { mm.revert(); window.removeEventListener('load', refresh); };
  }, []);
  return null;
}
