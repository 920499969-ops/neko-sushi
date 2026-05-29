import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import type { Dish } from '../../types/dish';
import ImageWithFallback from '../ui/ImageWithFallback';
import CatIcon from '../interactive/CatIcon';
import styles from './DishDetail.module.css';

interface Props {
  dish: Dish;
  onClose: () => void;
}

export default function DishDetail({ dish, onClose }: Props) {
  const { t } = useTranslation();
  const [selectedSize, setSelectedSize] = useState(dish.sizes[0]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return createPortal(
    <AnimatePresence>
      <motion.div
        className={styles.backdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className={styles.modal}
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          onClick={e => e.stopPropagation()}
        >
          <button className={styles.close} onClick={onClose} aria-label="Close">
            ✕
          </button>

          <div className={styles.hero}>
            <ImageWithFallback
              src={dish.imageUrl}
              alt={t(dish.nameKey)}
              className={styles.heroImg}
            />
          </div>

          <div className={styles.body}>
            <div className={styles.header}>
              <h2 className={styles.name}>{t(dish.nameKey)}</h2>
              <p className={styles.nameJp}>{dish.nameJp}</p>
              <div className={styles.tags}>
                {dish.isRecommended && <span className={styles.tagRec}>{t('recommended')}</span>}
                {dish.isSeasonal && <span className={styles.tagSeason}>{t('seasonal')}</span>}
                {dish.isVegetarian && <span className={styles.tagVeg}>{t('vegetarian')}</span>}
              </div>
            </div>

            <p className={styles.desc}>{t(dish.descKey)}</p>

            <div className={styles.sizes}>
              <h4 className={styles.sectionTitle}>Size</h4>
              <div className={styles.sizeOptions}>
                {dish.sizes.map(s => (
                  <button
                    key={s.label}
                    className={`${styles.sizeBtn} ${selectedSize.label === s.label ? styles.sizeActive : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    <span className={styles.sizeLabel}>{s.label}</span>
                    <span className={styles.sizePrice}>¥{s.price}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.ingredients}>
              <h4 className={styles.sectionTitle}>{t('detail.ingredients')}</h4>
              <div className={styles.ingredientList}>
                {dish.ingredients.map((ing, i) => (
                  <motion.span
                    key={ing.nameKey}
                    className={`${styles.ingredient} ${ing.isHighlight ? styles.ingHighlight : ''}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    {t(ing.nameKey)}
                  </motion.span>
                ))}
              </div>
            </div>

            {dish.allergens.length > 0 && (
              <div className={styles.allergens}>
                <h4 className={styles.sectionTitle}>{t('detail.allergens')}</h4>
                <div className={styles.allergenTags}>
                  {dish.allergens.map(a => (
                    <span key={a} className={styles.allergen}>{a}</span>
                  ))}
                </div>
              </div>
            )}

            {dish.pairingKey && (
              <p className={styles.pairing}>{t(dish.pairingKey)}</p>
            )}

            {dish.prepTimeKey && (
              <p className={styles.prep}>{t(dish.prepTimeKey)}</p>
            )}

            <div className={styles.mascot}>
              <CatIcon variant="face" size="sm" interactive />
              <span className={styles.mascotText}>Neko Sushi</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
