import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DishCard from './DishCard';
import CategoryTabs from './CategoryTabs';
import SectionTitle from '../ui/SectionTitle';
import { dishes, categories } from '../../data/dishes';
import type { Dish } from '../../types/dish';
import styles from './MenuSection.module.css';

interface Props {
  compact?: boolean;
  onDishClick: (dish: Dish) => void;
}

export default function MenuSection({ compact = false, onDishClick }: Props) {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('recommended');

  const filteredDishes = activeCategory === 'recommended'
    ? dishes.filter(d => d.isRecommended)
    : dishes.filter(d => d.category === activeCategory);

  const displayDishes = compact ? dishes.filter(d => d.isRecommended).slice(0, 6) : filteredDishes;

  return (
    <section className={styles.section}>
      <SectionTitle
        title={t('menu.title')}
        subtitle={t('menu.subtitle')}
      />
      <CategoryTabs
        categories={categories}
        active={activeCategory}
        onChange={setActiveCategory}
      />
      <div className={styles.grid}>
        {displayDishes.map((dish, i) => (
          <DishCard key={dish.id} dish={dish} onClick={onDishClick} index={i} />
        ))}
      </div>
      {compact && (
        <motion.div
          className={styles.viewAll}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link to="/menu" className={styles.viewAllLink}>
            {t('menu.viewFull')} →
          </Link>
        </motion.div>
      )}
    </section>
  );
}
