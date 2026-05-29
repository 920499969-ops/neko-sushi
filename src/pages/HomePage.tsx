import HeroCarousel from '../components/hero/HeroCarousel';
import MenuSection from '../components/menu/MenuSection';
import AboutSection from '../components/about/AboutSection';
import ContactSection from '../components/contact/ContactSection';
import NekoSushiMascot from '../components/interactive/NekoSushiMascot';
import { motion } from 'framer-motion';
import type { Dish } from '../types/dish';

interface Props { onDishClick: (dish: Dish) => void; }

export default function HomePage({ onDishClick }: Props) {
  return (
    <>
      <HeroCarousel />
      <div style={{ textAlign: 'center', padding: '40px 24px 8px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 24 }}
        >
          <NekoSushiMascot variant={0} size={180} />
          <div style={{ textAlign: 'left' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', color: 'var(--color-ink-black)' }}>猫寿司</h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-warm-gray)', fontStyle: 'italic' }}>猫と共に、至福の一貫を</p>
          </div>
        </motion.div>
      </div>
      <MenuSection compact onDishClick={onDishClick} />
      <AboutSection />
      <ContactSection />
    </>
  );
}
