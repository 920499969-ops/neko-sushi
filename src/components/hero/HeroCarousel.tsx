import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useCarousel } from '../../hooks/useCarousel';
import { carouselSlides } from '../../data/carousel-hero';
import ImageWithFallback from '../ui/ImageWithFallback';
import styles from './HeroCarousel.module.css';

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir < 0 ? '100%' : '-100%', opacity: 0 }),
};

export default function HeroCarousel() {
  const { t } = useTranslation();
  const { current, direction, goTo, isHovered, setIsHovered } = useCarousel(carouselSlides.length);

  const slide = carouselSlides[current];

  return (
    <section
      className={styles.hero}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.carousel}>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current}
            className={styles.slide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <ImageWithFallback
              src={slide.imageUrl}
              alt={t(slide.titleKey)}
              className={styles.image}
            />
            <div
              className={styles.overlay}
              style={{ background: `rgba(28, 22, 19, ${slide.overlayOpacity})` }}
            />
            <div className={styles.content}>
              <motion.h1
                className={styles.title}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {t(slide.titleKey)}
              </motion.h1>
              <motion.p
                className={styles.subtitle}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {t(slide.subtitleKey)}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={() => goTo(current - 1)} aria-label="Previous">‹</button>
      <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={() => goTo(current + 1)} aria-label="Next">›</button>

      <div className={styles.dots}>
        {carouselSlides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <div className={styles.progress}>
        <motion.div
          className={styles.progressBar}
          key={current}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: isHovered ? 999 : 5, ease: 'linear' }}
          style={{ transformOrigin: 'left' }}
        />
      </div>
    </section>
  );
}
