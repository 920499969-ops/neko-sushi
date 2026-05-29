import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import type { Dish } from '../../types/dish';
import ImageWithFallback from '../ui/ImageWithFallback';
import styles from './DishCard.module.css';

interface Props {
  dish: Dish;
  onClick: (dish: Dish) => void;
  index?: number;
}

export default function DishCard({ dish, onClick, index = 0 }: Props) {
  const { t } = useTranslation();

  return (
    <motion.article
      className={styles.card}
      onClick={() => onClick(dish)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.97 }}
      layout
    >
      <div className={styles.imageWrap}>
        <ImageWithFallback
          src={dish.thumbUrl}
          alt={t(dish.nameKey)}
          className={styles.image}
        />
        {dish.isRecommended && (
          <span className={styles.badge} title={t('recommended')}>
            <svg viewBox="0 0 16 16" className={styles.badgeIcon}><ellipse cx="5" cy="6" rx="2.5" ry="3" fill="currentColor"/><ellipse cx="11" cy="6" rx="2.5" ry="3" fill="currentColor"/><ellipse cx="4.5" cy="11.5" rx="2.8" ry="3" fill="currentColor"/><ellipse cx="11.5" cy="11.5" rx="2.8" ry="3" fill="currentColor"/><ellipse cx="8" cy="9" rx="3" ry="3.5" fill="currentColor"/></svg>
          </span>
        )}
        {dish.isSeasonal && (
          <span className={styles.seasonal}>{t('seasonal')}</span>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{t(dish.nameKey)}</h3>
        <p className={styles.nameJp}>{dish.nameJp}</p>
        <p className={styles.desc}>{t(dish.descKey)}</p>
        <div className={styles.footer}>
          <span className={styles.price}>
            ¥{dish.sizes[0].price}{dish.sizes.length > 1 ? '+' : ''}
          </span>
          {dish.isVegetarian && (
            <span className={styles.veggie}>{t('vegetarian')}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
