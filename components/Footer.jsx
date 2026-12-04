import { PERSON } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {PERSON.name}</span>
      <span>Built with Next.js · Press Ctrl/⌘ + K to jump anywhere</span>
    </footer>
  );
}
