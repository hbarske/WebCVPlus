import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import Hublot from '@/components/Hublot';
import Icon from '@/components/Icon';
import PageHeader from '@/components/PageHeader';
import StatusBar from '@/components/StatusBar';
import { certifications, sectors, skillGroups } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Compétences',
  description: 'Pilotage de projet, analyse métier, développement et automatisation, certifications IPMA-D, ITIL 4, PSM I, PSPO I.',
  alternates: { canonical: '/competences' },
};

export default function CompetencesPage() {
  return (
    <>
      <StatusBar left="MODULE 04 · CAPTEURS ET SYSTÈMES" right="TOUS SYSTÈMES OPÉRATIONNELS" />
      <Hublot variant="competences" top="HUBLOT 04 · SCAN DES SYSTÈMES" bottom="3 SYSTÈMES · 6 CERTIFICATIONS" />
      <PageHeader
        eyebrow="COMPÉTENCES"
        title="Capteurs et systèmes"
        lead="Trois systèmes qui travaillent ensemble : piloter le projet, comprendre le métier, construire la solution."
      />

      <div className="cards">
        {skillGroups.map((g, i) => (
          <section key={g.title} className={`panel card skill-group reveal d${i + 1}`} aria-label={g.title}>
            <div className="skill-head">
              <span className="icon-box icon-box-sm">
                <Icon name={g.icon} size={20} />
              </span>
              <h2>{g.title}</h2>
            </div>
            <ul className="chips">
              {g.items.map((it) => (
                <li key={it} className="chip">{it}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="split">
        <section className="panel section-panel certs reveal d2" aria-labelledby="certs">
          <h2 id="certs" className="section-title section-title-sm">Certifications</h2>
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <span className="cert-date">{c.date}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="panel section-panel sectors reveal d3" aria-labelledby="secteurs">
          <h2 id="secteurs" className="section-title section-title-sm">Secteurs explorés</h2>
          <ul className="sector-list">
            {sectors.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="tag-label">AUSSI CERTIFIÉ</p>
          <p>Samsung Knox · VMware UEM</p>
        </section>
      </div>

      <CtaBand
        title="Ces systèmes pour votre projet ?"
        text="Un premier échange pour cadrer votre besoin et définir un plan d'action."
        primary={{ href: '/contact', label: 'Discutons de votre projet' }}
      />
    </>
  );
}
