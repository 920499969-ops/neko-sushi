import type { ReactElement } from 'react';
import styles from './HeroBackground.module.css';

const slideThemes = [
  { bg: 'linear-gradient(135deg, #2C1810 0%, #4A3020 30%, #3A2015 60%, #1C0E08 100%)', accent: '#C84B31', decor: 'counter' },
  { bg: 'linear-gradient(135deg, #1A2A1A 0%, #2C4A2C 30%, #3A5A3A 60%, #1C2C1C 100%)', accent: '#7A9A3A', decor: 'interior' },
  { bg: 'linear-gradient(135deg, #1C1C2A 0%, #2A2A3A 30%, #1A1A2C 60%, #0E0E1C 100%)', accent: '#2C5F7C', decor: 'market' },
  { bg: 'linear-gradient(135deg, #2A1C14 0%, #3A2818 30%, #2C1C10 60%, #1A0E08 100%)', accent: '#D4A853', decor: 'counter' },
  { bg: 'linear-gradient(135deg, #1A1A18 0%, #2C2C24 30%, #1C1C18 60%, #0E0E0C 100%)', accent: '#B8956A', decor: 'tea' },
  { bg: 'linear-gradient(135deg, #201418 0%, #3A2428 30%, #2C181C 60%, #180E10 100%)', accent: '#E8A87C', decor: 'cat' },
];

function DecorCounter() {
  return (
    <svg viewBox="0 0 400 200" className={styles.decorSvg} aria-hidden="true">
      <rect x="20" y="60" width="360" height="12" rx="6" fill="rgba(255,255,255,0.06)" />
      <rect x="30" y="80" width="340" height="80" rx="4" fill="rgba(255,255,255,0.03)" />
      <circle cx="80" cy="100" r="14" fill="rgba(255,255,255,0.04)" />
      <circle cx="140" cy="100" r="14" fill="rgba(255,255,255,0.04)" />
      <circle cx="200" cy="100" r="14" fill="rgba(255,255,255,0.04)" />
      <circle cx="260" cy="100" r="14" fill="rgba(255,255,255,0.04)" />
      <circle cx="320" cy="100" r="14" fill="rgba(255,255,255,0.04)" />
      <line x1="60" y1="40" x2="340" y2="40" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <line x1="80" y1="20" x2="80" y2="70" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
      <line x1="320" y1="20" x2="320" y2="70" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
    </svg>
  );
}

function DecorInterior() {
  return (
    <svg viewBox="0 0 400 200" className={styles.decorSvg} aria-hidden="true">
      <rect x="40" y="30" width="60" height="80" rx="2" fill="rgba(255,255,255,0.04)" />
      <rect x="120" y="40" width="60" height="80" rx="2" fill="rgba(255,255,255,0.03)" />
      <rect x="200" y="30" width="60" height="80" rx="2" fill="rgba(255,255,255,0.04)" />
      <rect x="280" y="40" width="60" height="80" rx="2" fill="rgba(255,255,255,0.03)" />
      <line x1="0" y1="130" x2="400" y2="130" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <rect x="20" y="145" width="360" height="40" rx="2" fill="rgba(255,255,255,0.02)" />
    </svg>
  );
}

function DecorMarket() {
  return (
    <svg viewBox="0 0 400 200" className={styles.decorSvg} aria-hidden="true">
      <ellipse cx="100" cy="80" rx="50" ry="30" fill="rgba(255,255,255,0.03)" />
      <ellipse cx="200" cy="70" rx="40" ry="25" fill="rgba(255,255,255,0.04)" />
      <ellipse cx="300" cy="85" rx="45" ry="28" fill="rgba(255,255,255,0.03)" />
      <circle cx="80" cy="40" r="6" fill="rgba(255,255,255,0.05)" />
      <circle cx="220" cy="35" r="5" fill="rgba(255,255,255,0.04)" />
      <circle cx="320" cy="45" r="7" fill="rgba(255,255,255,0.05)" />
      <line x1="0" y1="120" x2="400" y2="120" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
    </svg>
  );
}

function DecorCat() {
  return (
    <svg viewBox="0 0 400 200" className={styles.decorSvg} aria-hidden="true">
      <circle cx="120" cy="80" r="40" fill="rgba(255,255,255,0.03)" />
      <path d="M80 50l15-20h50l15 20" fill="rgba(255,255,255,0.02)" />
      <circle cx="105" cy="72" r="6" fill="rgba(255,255,255,0.05)" />
      <circle cx="135" cy="72" r="6" fill="rgba(255,255,255,0.05)" />
      <ellipse cx="120" cy="95" rx="8" ry="5" fill="rgba(255,255,255,0.03)" />
      <circle cx="260" cy="100" r="30" fill="rgba(255,255,255,0.02)" />
      <circle cx="310" cy="60" r="25" fill="rgba(255,255,255,0.03)" />
    </svg>
  );
}

const decors: Record<string, () => ReactElement> = {
  counter: DecorCounter,
  interior: DecorInterior,
  market: DecorMarket,
  cat: DecorCat,
  tea: DecorCounter,
};

interface Props {
  index: number;
}

export default function HeroBackground({ index }: Props) {
  const theme = slideThemes[index % slideThemes.length];
  const DecorComponent = decors[theme.decor] || DecorCounter;

  return (
    <div className={styles.bg} style={{ background: theme.bg }}>
      <DecorComponent />
      <div className={styles.glow} style={{ borderColor: theme.accent }} />
    </div>
  );
}
