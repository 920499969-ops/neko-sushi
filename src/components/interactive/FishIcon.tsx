import { useState } from 'react';
import { motion } from 'framer-motion';
import { useBubbles } from '../../hooks/useBubbles';
import styles from './FishIcon.module.css';

interface Props {
  size?: number;
  direction?: 'left' | 'right';
  interactive?: boolean;
  className?: string;
}

export default function FishIcon({ size = 40, direction = 'right', interactive = true, className = '' }: Props) {
  const { triggerBubbles, BubbleContainer } = useBubbles();
  const [flipped, setFlipped] = useState(false);

  const handleClick = () => {
    if (!interactive) return;
    triggerBubbles(10);
    setFlipped(true);
    setTimeout(() => setFlipped(false), 400);
  };

  const scaleX = direction === 'left' ? -1 : 1;

  return (
    <BubbleContainer className={className}>
      <motion.button
        className={styles.fish}
        style={{ width: size, height: size * 0.7 }}
        onClick={handleClick}
        whileHover={interactive ? { scale: 1.15 } : {}}
        animate={{
          rotateY: flipped ? 180 : 0,
          y: [0, -4, 0],
        }}
        transition={{
          rotateY: { duration: 0.4 },
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        }}
        aria-label="Interactive fish - click for bubbles"
      >
        <svg viewBox="0 0 48 32" width={size} height={size * 0.7} style={{ transform: `scaleX(${scaleX})` }}>
          <ellipse cx="24" cy="16" rx="22" ry="13" fill="var(--color-akamai-red)" />
          <path d="M40 8l8 8-8 8" fill="var(--color-akamai-red)" />
          <circle cx="12" cy="14" r="2.5" fill="var(--color-cream)" />
          <circle cx="13" cy="13" r="1.2" fill="var(--color-ink-black)" />
          <path d="M20 18c1-2 4-2 6 1" stroke="var(--color-cream)" strokeWidth="1" fill="none" opacity="0.7" />
          <path d="M8 12l-3-2v4z" fill="var(--color-dashi-gold)" opacity="0.7" />
        </svg>
      </motion.button>
    </BubbleContainer>
  );
}
