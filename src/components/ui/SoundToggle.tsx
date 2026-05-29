import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useSound } from '../../context/SoundContext';
import styles from './SoundToggle.module.css';

export default function SoundToggle() {
  const { isMuted, toggleMute } = useSound();
  const { t } = useTranslation();

  return (
    <motion.button
      className={styles.toggle}
      onClick={toggleMute}
      aria-label={isMuted ? t('sound.unmute') : t('sound.mute')}
      whileTap={{ scale: 0.85 }}
      whileHover={{ scale: 1.1 }}
    >
      {isMuted ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.icon}>
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.icon}>
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M19.07 4.93a10 10 0 010 14.14" />
          <path d="M15.54 8.46a5 5 0 010 7.07" />
        </svg>
      )}
    </motion.button>
  );
}
