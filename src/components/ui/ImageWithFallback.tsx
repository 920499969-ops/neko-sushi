import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './ImageWithFallback.module.css';

interface Props {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

export default function ImageWithFallback({ src, alt, className = '', width, height }: Props) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <div className={`${styles.wrapper} ${className}`}>
      {status === 'loading' && <div className={styles.skeleton} />}
      {status === 'error' ? (
        <div className={styles.fallback}>
          <svg viewBox="0 0 160 120" className={styles.fallbackIcon}>
            <rect width="160" height="120" fill="var(--color-washi)" rx="8" />
            <circle cx="80" cy="50" r="20" fill="var(--color-cypress)" opacity="0.5" />
            <path d="M40 85c0-5 8-8 16-8s16 3 16 8" stroke="var(--color-warm-gray)" strokeWidth="1.5" fill="none" />
            <path d="M72 85c0-5 8-8 16-8s16 3 16 8" stroke="var(--color-warm-gray)" strokeWidth="1.5" fill="none" />
          </svg>
          <span className={styles.fallbackText}>Neko Sushi</span>
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={styles.image}
          initial={{ opacity: 0 }}
          animate={{ opacity: status === 'loaded' ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}
    </div>
  );
}
