import { PERSON } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} {PERSON.name} · Bengaluru</span>
        <span>Built with Next.js · Press Ctrl/⌘ + K to jump anywhere</span>
      </div>
    </footer>
  );
}
