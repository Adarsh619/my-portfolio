'use client';
import { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';

/* Turns smooth wheel scrolling off for visitors who prefer reduced motion. */
function RespectReducedMotion() {
  const lenis = useLenis();
  useEffect(() => {
    if (lenis && matchMedia('(prefers-reduced-motion: reduce)').matches) lenis.options.smoothWheel = false;
  }, [lenis]);
  return null;
}

/* Lenis smooth scrolling. Always rendered the same way, so the page is never re-mounted after load. */
export default function SmoothScroll({ children }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      <RespectReducedMotion />
      {children}
    </ReactLenis>
  );
}
