'use client';
import { useEffect, useState } from 'react';
import { ReactLenis } from 'lenis/react';

/* Lenis smooth scrolling, skipped when the visitor prefers reduced motion. */
export default function SmoothScroll({ children }) {
  const [smooth, setSmooth] = useState(false);
  useEffect(() => { setSmooth(!matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  if (!smooth) return children;
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
