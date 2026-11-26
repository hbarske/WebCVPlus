import CockpitWindow from '@/components/CockpitWindow';
import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';
import StatusBar from '@/components/StatusBar';
import { stats, systems } from '@/data/profile';

export default function HomePage() {
  return (
    <>
      <StatusBar left="MODULE 01 · BRIEFING" right="SYSTÈMES EN LIGNE" />
      <CockpitWindow />

      <section className="stats" aria-label="En chiffres">
        {stats.map((s, i) => (
          <div key={s.label} className={`panel stat reveal d${i + 1}`}>
            <span className="stat-val">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      <section className="section" aria-labelledby="systemes">
        <h2 id="systemes" className="section-title">Trois systèmes, une mission</h2>
        <div className="cards">
          {systems.map((s, i) => (
            <article key={s.title} className={`panel card system reveal d${i + 1}`}>
              <span className="icon-box">
                <Icon name={s.icon} />
              </span>
              <span className="tag-label">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Prêt pour le décollage ?"
        text="Un premier échange pour cadrer votre besoin et définir un plan d'action."
        primary={{ href: '/contact', label: 'Ouvrir le canal de communication' }}
      />
    </>
  );
}
