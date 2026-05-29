import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMeow } from '../../hooks/useMeow';
import NekoSushiMascot from './NekoSushiMascot';
import styles from './CatIcon.module.css';

interface Props {
  variant?: 'face' | 'full' | 'paw';
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  className?: string;
  ariaLabel?: string;
}

const sizes = { sm: 56, md: 90, lg: 140 };

function PawSVG({ px }: { px: number }) {
  return (
    <svg viewBox="0 0 32 32" width={px} height={px} fill="none">
      <ellipse cx="10" cy="12" rx="5" ry="6" fill="#E8943A" stroke="#C8782A" strokeWidth="0.7" />
      <ellipse cx="22" cy="12" rx="5" ry="6" fill="#E8943A" stroke="#C8782A" strokeWidth="0.7" />
      <ellipse cx="9" cy="23" rx="5.5" ry="6" fill="#E8943A" stroke="#C8782A" strokeWidth="0.7" />
      <ellipse cx="23" cy="23" rx="5.5" ry="6" fill="#E8943A" stroke="#C8782A" strokeWidth="0.7" />
      <ellipse cx="16" cy="17" rx="6" ry="7" fill="#F0A040" stroke="#C8782A" strokeWidth="0.7" />
    </svg>
  );
}

export default function CatIcon({ variant = 'face', size = 'md', interactive = true, className = '', ariaLabel }: Props) {
  const { playMeow } = useMeow();
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (!interactive) return;
    playMeow();
    setClicked(true);
    setTimeout(() => setClicked(false), 300);
  };

  const px = sizes[size];

  return (
    <motion.button
      className={`${styles.cat} ${className}`}
      style={{ width: px, height: px }}
      onClick={handleClick}
      whileHover={interactive ? { scale: 1.06 } : {}}
      animate={clicked ? { scale: [1, 1.08, 1] } : undefined}
      transition={{ duration: 0.3 }}
      aria-label={ariaLabel || 'Cat mascot'}
    >
      {variant === 'paw' ? (
        <PawSVG px={px} />
      ) : (
        <NekoSushiMascot variant={variant === 'full' ? Math.floor(Math.random() * 5) : 0} size={px} />
      )}
    </motion.button>
  );
}
