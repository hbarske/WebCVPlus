import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import Hublot from '@/components/Hublot';
import StatusBar from '@/components/StatusBar';
import { aptitudes, fiche, steps } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Profil',
  description: 'Ingénieur EPFL, chef de projet IPMA-D et business analyst : approche, formation et aptitudes.',
  alternates: { canonical: '/profil' },
};

export default function ProfilPage() {
  return (
    <>
      <StatusBar left="MODULE 02 · SYSTÈME DE CONTRÔLE" right="PROFIL CHARGÉ" />
      <Hublot variant="profil" top="HUBLOT 02 · VUE EXTÉRIEURE" bottom="SECTEUR PROFIL · CAP 112°" />

      <section className="panel profile-hero scan reveal">
        <div className="profile-intro">
          <p className="eyebrow">PROFIL</p>
          <h1 className="page-title">
            Ingénieur de formation, <span className="glow">pilote de projets IT.</span>
          </h1>
          <p className="lead">
            J&apos;associe gestion de projet et informatique pour comprendre ce dont les clients ont réellement besoin,
            puis y répondre. Des données de marché chez Reuters à la mobilité d&apos;entreprise chez Multitel, j&apos;ai
            couvert tout le cycle de vie d&apos;une solution : avant-vente, analyse, développement, déploiement et
            support.
          </p>
        </div>
        <dl className="fiche reveal d1">
          <p className="tag-label">FICHE SIGNALÉTIQUE</p>
          {fiche.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                <strong>{f.value}</strong>
                {f.extra && <span>{f.extra}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section" aria-labelledby="sequence">
        <h2 id="sequence" className="section-title">Séquence de mission</h2>
        <ol className="cards steps">
          {steps.map((s, i) => (
            <li key={s.n} className={`panel card step reveal d${i + 1}`}>
              <span className="step-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel section-panel reveal d2" aria-labelledby="aptitudes">
        <h2 id="aptitudes" className="section-title">Aptitudes</h2>
        <ul className="pills">
          {aptitudes.map((a) => (
            <li key={a} className="pill">{a}</li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Voir les missions accomplies"
        text="Les projets, les résultats et les chiffres, entrée par entrée."
        secondary={{ href: '/experience', label: 'Journal de bord' }}
        primary={{ href: '/contact', label: 'Discutons de votre projet' }}
      />
    </>
  );
}
