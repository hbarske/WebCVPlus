import Link from 'next/link';
import { profile } from '@/data/profile';

export default function SiteFooter() {
  return (
    <footer className="foot">
      <span>© {new Date().getFullYear()} {profile.name} · Genève</span>
      <span className="foot-links">
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <Link href="/contact">Contact</Link>
      </span>
    </footer>
  );
}
