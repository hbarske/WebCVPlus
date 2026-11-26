type Props = { left: string; right: string; dot?: 'neon' | 'status' | 'none' };

export default function StatusBar({ left, right, dot = 'neon' }: Props) {
  return (
    <div className="statusbar">
      <span>{left}</span>
      <span className="statusbar-right">
        {dot !== 'none' && <span className={`dot dot-${dot}`} aria-hidden="true" />}
        {right}
      </span>
    </div>
  );
}
