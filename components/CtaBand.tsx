import Link from 'next/link';

type Action = { href: string; label: string };
type Props = { title: string; text: string; primary: Action; secondary?: Action };

export default function CtaBand({ title, text, primary, secondary }: Props) {
  return (
    <section className="cta-band">
      <div className="cta-band-text">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="cta-row">
        {secondary && (
          <Link href={secondary.href} className="cta cta-secondary">
            {secondary.label}
          </Link>
        )}
        <Link href={primary.href} className="cta cta-primary">
          {primary.label}
        </Link>
      </div>
    </section>
  );
}
