'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems, profile } from '@/data/profile';
import Telemetry from './Telemetry';

export default function CockpitSidebar() {
  const pathname = usePathname();

  return (
    <div className="side">
      <nav className="cockpit" aria-label="Navigation principale">
        <Link href="/" className="brand" aria-label={`Accueil – ${profile.name}`}>
          <span className="logo" aria-hidden="true">{profile.initials}</span>
          <span className="brand-text">
            <span className="brand-name">{profile.name.toUpperCase()}</span>
            <span className="brand-role">{profile.role}</span>
          </span>
        </Link>
        <div className="nav-block">
          <p className="nav-label">MODULES DE BORD</p>
          <ul className="nav-links">
            {navItems.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link href={item.href} className="navlink" aria-current={active ? 'page' : undefined}>
                    <span className="num">{item.n}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="nav-status">
          <span className="nav-status-head">
            <span className="dot dot-status" aria-hidden="true" />
            {profile.location}
          </span>
          <span className="nav-status-text">
            {profile.certificationsShort}
            <br />
            {profile.languagesShort}
          </span>
        </div>
        <div className="nav-social">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </nav>
      <Telemetry />
    </div>
  );
}
