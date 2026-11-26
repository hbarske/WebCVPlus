import Link from 'next/link';
import { navItems, profile } from '@/data/profile';
import DomeRivets from './DomeRivets';
import Earth from './Earth';
import Icon from './Icon';

const LEDS = ['CADRAGE', 'ANALYSE', 'CONSTRUCTION', 'SUPPORT'];

export default function CockpitWindow() {
  return (
    <section className="cockpit-window reveal" aria-labelledby="hero-title">
      <div className="frame">
        <div className="seal" aria-hidden="true" />
        <DomeRivets />
        <span className="beacon" aria-hidden="true" />
        <span className="roof-plate" aria-hidden="true">HB-01</span>

        <div className="canopy scan">
          <div className="space" aria-hidden="true" />
          <div className="stars-far" aria-hidden="true" />
          <div className="stars-near" aria-hidden="true" />
          <div className="shooting" aria-hidden="true" />
          <div className="planet earth float hero-earth" aria-hidden="true">
            <Earth />
            <div className="reticle" />
            <div className="hud-txt target">CIBLE · VOTRE PROJET</div>
          </div>
          <div className="moon float hero-moon" aria-hidden="true" />
          <div className="planet mars float hero-mars" aria-hidden="true" />
          <div className="glare" aria-hidden="true" />
          <div className="bulge" aria-hidden="true" />
          <div className="hud-c tl" aria-hidden="true" />
          <div className="hud-c tr" aria-hidden="true" />
          <div className="hud-c bl" aria-hidden="true" />
          <div className="hud-c br" aria-hidden="true" />
          <div className="hud-txt hero-readout" aria-hidden="true">VUE COCKPIT · CAP 046° · CROISIÈRE</div>

          <div className="hero-copy">
            <p className="eyebrow eyebrow-space">BRIEFING DE MISSION</p>
            <h1 id="hero-title" className="hero-title">
              Du besoin métier <span>à la solution livrée.</span>
            </h1>
            <p className="hero-lead">{profile.description}</p>
            <nav className="mission" aria-label="Ordre de mission">
              <p className="mission-label">ORDRE DE MISSION</p>
              <ul className="mission-list">
                {navItems.slice(1).map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="mchip">
                      <span className="num">{item.n}</span>
                      {item.mission}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="hero-actions">
              <Link href="/contact" className="cta cta-primary">
                Discutons de votre projet
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="/experience" className="cta cta-ghost">
                Voir mon parcours
              </Link>
            </div>
          </div>
        </div>

        <div className="fr-rivets" aria-hidden="true" />
        <div className="fr-slant l" aria-hidden="true" />
        <div className="fr-slant r" aria-hidden="true" />
      </div>

      <div className="weld" aria-hidden="true" />
      <div className="console-plate hull">
        <div className="console">
          <div className="leds">
            {LEDS.map((l, i) => (
              <span key={l} className="led-item">
                <span className="led" style={{ animationDelay: `${i * 0.6}s` }} aria-hidden="true" />
                {l}
              </span>
            ))}
          </div>
          <span>SYSTÈMES NOMINAUX</span>
        </div>
      </div>
    </section>
  );
}
