import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import type { DishCategory } from '../../types/dish';
import styles from './CategoryTabs.module.css';

interface Props {
  categories: DishCategory[];
  active: string;
  onChange: (id: string) => void;
}

export default function CategoryTabs({ categories, active, onChange }: Props) {
  const { t } = useTranslation();

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs}>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`${styles.tab} ${active === cat.id ? styles.active : ''}`}
            onClick={() => onChange(cat.id)}
          >
            <span className={styles.icon}>{cat.icon}</span>
            <span className={styles.label}>{t(cat.labelKey)}</span>
            {active === cat.id && (
              <motion.span
                className={styles.indicator}
                layoutId="cat-tab-indicator"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
