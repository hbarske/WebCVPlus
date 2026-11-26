type Variant = 'profil' | 'experience' | 'competences' | 'contact';
type Props = { variant: Variant; top: string; bottom: string };

function Bodies({ variant }: { variant: Variant }) {
  switch (variant) {
    case 'profil':
      return (
        <>
          <div className="planet float" style={{ width: 240, height: 240, right: '8%', top: 26 }}>
            <div className="planet-ring" />
          </div>
          <div className="moon float" style={{ width: 26, height: 26, right: '32%', top: 30, animationDuration: '9s' }} />
        </>
      );
    case 'experience':
      return (
        <>
          <div className="trail" />
          <div className="planet violet float" style={{ width: 300, height: 300, right: '14%', top: 40 }} />
          <div className="moon float" style={{ width: 20, height: 20, right: '46%', top: 72, animationDuration: '8s' }} />
        </>
      );
    case 'competences':
      return (
        <>
          <div className="planet teal float" style={{ width: 200, height: 200, right: '10%', top: 30 }} />
          <div className="planet float" style={{ width: 60, height: 60, right: '36%', top: 22, animationDuration: '10s' }} />
          <div className="sweep-line" />
        </>
      );
    case 'contact':
      return (
        <>
          <div className="planet" style={{ width: 520, height: 520, right: '6%', top: 70 }} />
          <div className="moon float" style={{ width: 30, height: 30, right: '40%', top: 28 }} />
          <div className="wave" style={{ right: 'calc(6% + 240px)', top: 46 }} />
          <div className="wave" style={{ right: 'calc(6% + 240px)', top: 46, animationDelay: '1s' }} />
          <div className="wave" style={{ right: 'calc(6% + 240px)', top: 46, animationDelay: '2s' }} />
        </>
      );
  }
}

export default function Hublot({ variant, top, bottom }: Props) {
  return (
    <div className="hublot" aria-hidden="true">
      <div className="space" />
      <div className="stars-far" />
      <div className="stars-near" />
      <Bodies variant={variant} />
      <div className="rim" />
      <div className="gasket" />
      <div className="bolts" />
      <div className="hud-txt h-top">{top}</div>
      <div className="hud-txt h-bottom">{bottom}</div>
    </div>
  );
}
