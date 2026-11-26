import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import Hublot from '@/components/Hublot';
import PageHeader from '@/components/PageHeader';
import StatusBar from '@/components/StatusBar';
import { experiences, missions } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Expérience',
  description: 'Parcours de Harald Barske : Reuters, Multitel, Handylife, Fasteris et missions indépendantes, avec résultats chiffrés.',
  alternates: { canonical: '/experience' },
};

export default function ExperiencePage() {
  return (
    <>
      <StatusBar left="MODULE 03 · JOURNAL DE BORD" right="2000 → 2026" dot="none" />
      <Hublot variant="experience" top="HUBLOT 03 · JOURNAL DE BORD" bottom="TRAJECTOIRE 2000 → 2026" />
      <PageHeader
        eyebrow="EXPÉRIENCE"
        title="Journal de bord"
        lead="Chaque entrée résume une mission : le contexte, ce que j'ai fait et ce que cela a changé."
      />

      <section className="section reveal d1" aria-labelledby="phares">
        <h2 id="phares" className="section-title section-title-sm">Missions phares</h2>
        <div className="cards">
          {missions.map((m) => (
            <article key={m.title} className="panel card mission-card">
              <span className="tag-label">{m.tag}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              <dl className="kpis">
                {m.kpis.map((k) => (
                  <div key={k.label}>
                    <dt>{k.value}</dt>
                    <dd>{k.label}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="panel journal" aria-labelledby="entrees">
        <h2 id="entrees" className="section-title section-title-sm">Entrées du journal</h2>
        <ol className="entries">
          {experiences.map((e, i) => (
            <li key={e.period} className={`entry reveal d${Math.min(i + 1, 4)}`}>
              <span className={`node${i === 0 ? ' node-live' : ''}`} aria-hidden="true" />
              <div className="entry-body">
                <p className="entry-date">{e.period}</p>
                <h3>{e.title}</h3>
                <p className="entry-place">{e.place}</p>
                <p>{e.text}</p>
                <ul className="tags" aria-label="Technologies">
                  {e.tags.map((t) => (
                    <li key={t} className="tag">{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        title="Votre projet, prochaine entrée ?"
        text="Parlons de votre besoin et du plan d'action qui va avec."
        primary={{ href: '/contact', label: 'Discutons de votre projet' }}
      />
    </>
  );
}
