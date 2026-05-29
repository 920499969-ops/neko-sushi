import type { ReactElement } from 'react';
import styles from './DishImage.module.css';

const categoryStyles: Record<string, { bg: string; pattern: string; accent: string }> = {
  nigiri:       { bg: '#F5E6D3', pattern: 'nigiri', accent: '#E8A87C' },
  maki:         { bg: '#E8F0E3', pattern: 'maki', accent: '#7A9A3A' },
  sashimi:      { bg: '#FDE8E0', pattern: 'sashimi', accent: '#C84B31' },
  temaki:       { bg: '#F0EDE4', pattern: 'temaki', accent: '#B8956A' },
  appetizer:    { bg: '#FDF3E0', pattern: 'appetizer', accent: '#D4A853' },
  dessert:      { bg: '#EEF2E8', pattern: 'dessert', accent: '#7A9A3A' },
  drinks:       { bg: '#F2EDE5', pattern: 'drinks', accent: '#B8956A' },
  special:      { bg: '#FDF0E8', pattern: 'special', accent: '#D4A853' },
  recommended:  { bg: '#FDE8E0', pattern: 'recommended', accent: '#C84B31' },
};

function NigiriPattern() {
  return (
    <svg viewBox="0 0 200 150" className={styles.patternSvg} aria-hidden="true">
      <defs>
        <linearGradient id="rice1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBF5" />
          <stop offset="100%" stopColor="#F0E8D8" />
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="60" rx="38" ry="20" fill="url(#rice1)" stroke="#E8D5B7" strokeWidth="1" />
      <rect x="32" y="45" width="76" height="18" rx="6" fill="url(#rice1)" />
      <path d="M45 58c3-4 12-6 20-4" stroke="#E8A87C" strokeWidth="2" fill="none" opacity="0.6" />
      <ellipse cx="140" cy="55" rx="35" ry="18" fill="url(#rice1)" stroke="#E8D5B7" strokeWidth="1" />
      <rect x="105" y="42" width="70" height="16" rx="6" fill="url(#rice1)" />
      <path d="M118 53c3-4 12-6 20-4" stroke="#D4956B" strokeWidth="2" fill="none" opacity="0.6" />
      <ellipse cx="60" cy="110" rx="42" ry="22" fill="url(#rice1)" stroke="#E8D5B7" strokeWidth="1" />
      <rect x="18" y="95" width="84" height="20" rx="6" fill="url(#rice1)" />
      <path d="M32 106c4-4 14-6 22-3" stroke="#E8A87C" strokeWidth="2" fill="none" opacity="0.6" />
      <ellipse cx="150" cy="105" rx="36" ry="20" fill="url(#rice1)" stroke="#E8D5B7" strokeWidth="1" />
      <rect x="114" y="92" width="72" height="18" rx="6" fill="url(#rice1)" />
    </svg>
  );
}

function MakiPattern() {
  return (
    <svg viewBox="0 0 200 150" className={styles.patternSvg} aria-hidden="true">
      <defs>
        <radialGradient id="maki1">
          <stop offset="0%" stopColor="#F0E8D8" />
          <stop offset="60%" stopColor="#E8D5B7" />
          <stop offset="100%" stopColor="#2C5F2C" />
        </radialGradient>
        <radialGradient id="maki2">
          <stop offset="0%" stopColor="#FFFBF5" />
          <stop offset="50%" stopColor="#F5E6D3" />
          <stop offset="100%" stopColor="#1C3A1C" />
        </radialGradient>
      </defs>
      <circle cx="55" cy="55" r="28" fill="url(#maki1)" />
      <circle cx="55" cy="55" r="12" fill="#F5E6D3" opacity="0.7" />
      <circle cx="55" cy="55" r="6" fill="#C84B31" opacity="0.5" />
      <circle cx="130" cy="50" r="24" fill="url(#maki2)" />
      <circle cx="130" cy="50" r="10" fill="#F5E6D3" opacity="0.7" />
      <circle cx="130" cy="50" r="5" fill="#E8A87C" opacity="0.6" />
      <circle cx="90" cy="105" r="30" fill="url(#maki1)" />
      <circle cx="90" cy="105" r="14" fill="#F5E6D3" opacity="0.7" />
      <circle cx="90" cy="105" r="7" fill="#7A9A3A" opacity="0.5" />
      <circle cx="160" cy="110" r="22" fill="url(#maki2)" />
      <circle cx="160" cy="110" r="9" fill="#F5E6D3" opacity="0.7" />
    </svg>
  );
}

function SashimiPattern() {
  return (
    <svg viewBox="0 0 200 150" className={styles.patternSvg} aria-hidden="true">
      <defs>
        <linearGradient id="sash1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8734A" />
          <stop offset="40%" stopColor="#F2947A" />
          <stop offset="100%" stopColor="#FDE8E0" />
        </linearGradient>
        <linearGradient id="sash2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D4523A" />
          <stop offset="50%" stopColor="#E8734A" />
          <stop offset="100%" stopColor="#FDE0D5" />
        </linearGradient>
      </defs>
      <rect x="20" y="20" width="80" height="28" rx="6" fill="url(#sash1)" opacity="0.85" />
      <line x1="30" y1="34" x2="70" y2="20" stroke="#FFF" strokeWidth="0.3" opacity="0.4" />
      <rect x="18" y="56" width="90" height="26" rx="6" fill="url(#sash2)" opacity="0.8" />
      <line x1="28" y1="69" x2="80" y2="56" stroke="#FFF" strokeWidth="0.3" opacity="0.4" />
      <rect x="22" y="90" width="76" height="30" rx="6" fill="url(#sash1)" opacity="0.9" />
      <rect x="110" y="26" width="70" height="22" rx="5" fill="url(#sash2)" opacity="0.75" />
      <rect x="105" y="60" width="78" height="24" rx="5" fill="url(#sash1)" opacity="0.85" />
      <rect x="112" y="95" width="66" height="28" rx="5" fill="url(#sash2)" opacity="0.8" />
    </svg>
  );
}

function AppetizerPattern() {
  return (
    <svg viewBox="0 0 200 150" className={styles.patternSvg} aria-hidden="true">
      <circle cx="55" cy="55" r="30" fill="#F5EDDE" stroke="#E8D5B7" strokeWidth="1.5" />
      <circle cx="55" cy="55" r="20" fill="#FDF3E0" opacity="0.7" />
      <ellipse cx="50" cy="50" rx="6" ry="4" fill="#D4A853" opacity="0.5" />
      <ellipse cx="60" cy="58" rx="5" ry="3" fill="#7A9A3A" opacity="0.4" />
      <rect x="115" y="30" width="50" height="50" rx="8" fill="#F5EDDE" stroke="#E8D5B7" strokeWidth="1.5" />
      <rect x="122" y="37" width="36" height="36" rx="4" fill="#FDF3E0" opacity="0.7" />
      <ellipse cx="140" cy="48" rx="10" ry="8" fill="#D4A853" opacity="0.3" />
      <circle cx="85" cy="110" r="26" fill="#F0E8D8" stroke="#D4A853" strokeWidth="1" />
      <circle cx="85" cy="110" r="14" fill="#FDF3E0" opacity="0.6" />
    </svg>
  );
}

function DessertPattern() {
  return (
    <svg viewBox="0 0 200 150" className={styles.patternSvg} aria-hidden="true">
      <rect x="25" y="20" width="55" height="55" rx="14" fill="#E8F0E3" stroke="#7A9A3A" strokeWidth="1.5" />
      <rect x="35" y="30" width="35" height="35" rx="8" fill="#7A9A3A" opacity="0.3" />
      <circle cx="52" cy="47" r="8" fill="#7A9A3A" opacity="0.5" />
      <circle cx="120" y="45" r="28" fill="#F0EDE4" stroke="#B8956A" strokeWidth="1.5" />
      <circle cx="120" cy="45" r="16" fill="#D4A853" opacity="0.25" />
      <circle cx="120" cy="45" r="6" fill="#C84B31" opacity="0.4" />
      <ellipse cx="85" cy="115" rx="40" ry="18" fill="#E8F0E3" stroke="#7A9A3A" strokeWidth="1.5" />
      <ellipse cx="85" cy="110" rx="25" ry="10" fill="#7A9A3A" opacity="0.2" />
    </svg>
  );
}

function DrinksPattern() {
  return (
    <svg viewBox="0 0 200 150" className={styles.patternSvg} aria-hidden="true">
      <rect x="30" y="15" width="24" height="55" rx="6" fill="#F5EDDE" stroke="#B8956A" strokeWidth="1.5" />
      <rect x="36" y="20" width="12" height="40" rx="3" fill="#D4A853" opacity="0.3" />
      <rect x="80" y="30" width="20" height="45" rx="5" fill="#F5EDDE" stroke="#B8956A" strokeWidth="1.5" />
      <rect x="85" y="35" width="10" height="32" rx="3" fill="#7A9A3A" opacity="0.25" />
      <rect x="136" y="22" width="22" height="50" rx="6" fill="#F5EDDE" stroke="#B8956A" strokeWidth="1.5" />
      <rect x="142" y="28" width="10" height="36" rx="3" fill="#D4A853" opacity="0.2" />
      <ellipse cx="55" cy="110" rx="30" ry="12" fill="#F0E8D8" stroke="#B8956A" strokeWidth="1" />
      <ellipse cx="130" cy="108" rx="26" ry="10" fill="#F0E8D8" stroke="#B8956A" strokeWidth="1" />
    </svg>
  );
}

function SpecialPattern() {
  return (
    <svg viewBox="0 0 200 150" className={styles.patternSvg} aria-hidden="true">
      <defs>
        <radialGradient id="spec1">
          <stop offset="0%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#B8956A" />
        </radialGradient>
      </defs>
      <line x1="0" y1="10" x2="200" y2="10" stroke="#D4A853" strokeWidth="0.5" opacity="0.3" />
      <line x1="0" y1="30" x2="200" y2="30" stroke="#D4A853" strokeWidth="0.5" opacity="0.2" />
      <ellipse cx="60" cy="55" rx="35" ry="22" fill="#FDF8F0" stroke="url(#spec1)" strokeWidth="1.5" />
      <path d="M40 50c5-5 15-4 20 2" stroke="#D4A853" strokeWidth="1.5" fill="none" opacity="0.5" />
      <circle cx="55" cy="60" r="4" fill="#C84B31" opacity="0.5" />
      <ellipse cx="145" cy="50" rx="32" ry="20" fill="#FDF8F0" stroke="url(#spec1)" strokeWidth="1.5" />
      <path d="M128 44c5-4 12-3 16 2" stroke="#D4A853" strokeWidth="1.5" fill="none" opacity="0.5" />
      <line x1="0" y1="75" x2="200" y2="75" stroke="#D4A853" strokeWidth="0.5" opacity="0.15" />
      <ellipse cx="100" cy="110" rx="45" ry="22" fill="#FDF8F0" stroke="url(#spec1)" strokeWidth="1.5" />
      <ellipse cx="100" cy="108" rx="28" ry="14" fill="url(#spec1)" opacity="0.1" />
      <circle cx="95" cy="105" r="5" fill="#C84B31" opacity="0.4" />
      <line x1="0" y1="140" x2="200" y2="140" stroke="#D4A853" strokeWidth="0.5" opacity="0.3" />
    </svg>
  );
}

function DefaultPattern() {
  return (
    <svg viewBox="0 0 200 150" className={styles.patternSvg} aria-hidden="true">
      <ellipse cx="60" cy="50" rx="36" ry="20" fill="#F5EDDE" stroke="#E8D5B7" strokeWidth="1" />
      <ellipse cx="140" cy="55" rx="32" ry="18" fill="#F5EDDE" stroke="#E8D5B7" strokeWidth="1" />
      <ellipse cx="100" cy="115" rx="42" ry="22" fill="#F5EDDE" stroke="#E8D5B7" strokeWidth="1" />
    </svg>
  );
}

const patterns: Record<string, () => ReactElement> = {
  nigiri: NigiriPattern,
  maki: MakiPattern,
  sashimi: SashimiPattern,
  temaki: MakiPattern,
  appetizer: AppetizerPattern,
  dessert: DessertPattern,
  drinks: DrinksPattern,
  special: SpecialPattern,
  recommended: SashimiPattern,
};

interface Props {
  category: string;
  name: string;
}

export default function DishImage({ category, name }: Props) {
  const style = categoryStyles[category] || categoryStyles.nigiri;
  const PatternComponent = patterns[category] || DefaultPattern;

  return (
    <div className={styles.container} style={{ backgroundColor: style.bg }}>
      <PatternComponent />
      <div className={styles.label}>
        <span className={styles.labelIcon}>
          {category === 'nigiri' || category === 'maki' ? '🍣' :
           category === 'sashimi' ? '🐟' :
           category === 'appetizer' ? '🍶' :
           category === 'dessert' ? '🍡' :
           category === 'drinks' ? '🍵' :
           category === 'special' ? '⭐' : '🍣'}
        </span>
        <span className={styles.labelText}>{name}</span>
      </div>
    </div>
  );
}
