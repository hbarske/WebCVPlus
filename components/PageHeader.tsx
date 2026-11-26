import type { ReactNode } from 'react';

type Props = { eyebrow: string; title: ReactNode; lead: string };

export default function PageHeader({ eyebrow, title, lead }: Props) {
  return (
    <header className="page-head reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      <p className="lead">{lead}</p>
    </header>
  );
}
