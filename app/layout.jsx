import { Newsreader, Public_Sans, JetBrains_Mono } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

const display = Newsreader({ subsets: ['latin'], variable: '--font-display', weight: ['400', '500'] });
const body = Public_Sans({ subsets: ['latin'], variable: '--font-body', weight: ['400', '500', '600'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400', '500'] });

/* Runs before paint: applies the saved theme (light by default) with no flash, and marks
   the page for entrance motion unless the visitor prefers reduced motion. */
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');d.setAttribute('data-theme',t==='dark'?'dark':'light');}catch(e){d.setAttribute('data-theme','light');}if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');})();`;

export const metadata = {
  title: 'Adarsh Pradhan R — Full-Stack & AI Engineer',
  description: 'Full-stack developer in Bengaluru building SaaS platforms, marketplaces and AI-powered apps with TypeScript, React, Next.js, Node.js and PostgreSQL.'
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F4EFE6'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
