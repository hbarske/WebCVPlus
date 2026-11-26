type Props = { name: 'target' | 'chart' | 'code' | 'arrow' | 'mail' | string; size?: number };

export default function Icon({ name, size = 22 }: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (name) {
    case 'target':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...common}>
          <path d="M3 20h18" />
          <path d="M6 16V10M11 16V5M16 16v-8M21 16v-4" />
        </svg>
      );
    case 'code':
      return (
        <svg {...common}>
          <path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
  }
}
