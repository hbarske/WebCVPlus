import type { Metadata } from 'next';
import Hublot from '@/components/Hublot';
import Icon from '@/components/Icon';
import PageHeader from '@/components/PageHeader';
import StatusBar from '@/components/StatusBar';
import { mailto, profile } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contacter Harald Barske, chef de projet IT et business analyst à Genève : e-mail et LinkedIn.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <StatusBar left="MODULE 05 · CANAL DE COMMUNICATION" right="CANAL OUVERT" dot="status" />
      <Hublot variant="contact" top="HUBLOT 05 · ANTENNE DE COMMUNICATION" bottom="FRÉQUENCE OUVERTE · GENÈVE" />
      <PageHeader
        eyebrow="CONTACT"
        title={
          <>
            Discutons de <span className="glow">votre projet</span>
          </>
        }
        lead="Poste à pourvoir, mission ou simple échange : écrivez-moi, je reviens vers vous avec une première lecture et un plan d'action."
      />

      <div className="contact-grid">
        <section className="panel contact-main reveal d1" aria-labelledby="ecrire">
          <span className="icon-box">
            <Icon name="mail" />
          </span>
          <h2 id="ecrire">Écrivez-moi directement</h2>
          <p>Un e-mail suffit pour démarrer : quelques lignes sur votre besoin, je réponds rapidement.</p>
          <a href={mailto()} className="cta cta-primary cta-lg">
            Envoyer un e-mail
            <Icon name="arrow" size={18} />
          </a>
          <p className="contact-address">
            ou copiez l&apos;adresse : <strong>{profile.email}</strong>
          </p>
        </section>

        <aside className="panel channels reveal d2" aria-label="Autres canaux">
          <p className="tag-label">AUTRES FRÉQUENCES</p>
          <div>
            <span className="channel-label">LinkedIn</span>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Harald Barske</a>
          </div>
          <div>
            <span className="channel-label">GitHub</span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/hbarske</a>
          </div>
          <div>
            <span className="channel-label">Base</span>
            <strong>{profile.location} · FR / EN / DE</strong>
          </div>
        </aside>
      </div>
    </>
  );
}
