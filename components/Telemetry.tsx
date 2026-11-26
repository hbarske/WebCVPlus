import Link from 'next/link';
import { telemetry } from '@/data/profile';

export default function Telemetry() {
  return (
    <>
      <section className="telemetry side-extra" aria-label="Télémétrie">
        <div className="telemetry-head">
          <span>TÉLÉMÉTRIE</span>
          <span className="telemetry-live">
            <span className="led led-sm" aria-hidden="true" />
            EN LIGNE
          </span>
        </div>
        <div className="radar" aria-hidden="true">
          <div className="radar-sweep" />
          <span className="blip" style={{ left: '30%', top: '34%' }} />
          <span className="blip" style={{ left: '66%', top: '58%', animationDelay: '1.4s' }} />
          <span className="blip" style={{ left: '46%', top: '76%', animationDelay: '2.2s' }} />
        </div>
        <dl className="telemetry-grid">
          {telemetry.map((t) => (
            <div key={t.label}>
              <dt>{t.value}</dt>
              <dd>{t.label}</dd>
            </div>
          ))}
        </dl>
        <Link href="/contact" className="cta cta-primary cta-sm">
          Ouvrir le canal
        </Link>
      </section>
      <div className="plate side-extra">
        <span className="screw s-tl" aria-hidden="true" />
        <span className="screw s-tr" aria-hidden="true" />
        <span className="screw s-bl" aria-hidden="true" />
        <span className="screw s-br" aria-hidden="true" />
        <span className="plate-label">PLAQUE D&apos;IMMATRICULATION</span>
        <span className="plate-id">HB-01</span>
        <span className="plate-text">Classe chef de projet · Port d&apos;attache Genève · En service depuis 2000</span>
      </div>
    </>
  );
}
