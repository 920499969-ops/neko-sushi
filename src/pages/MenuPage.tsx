import MenuSection from '../components/menu/MenuSection';
import type { Dish } from '../types/dish';

interface Props { onDishClick: (dish: Dish) => void; }

export default function MenuPage({ onDishClick }: Props) {
  return (
    <div style={{ paddingTop: 80 }}>
      <MenuSection onDishClick={onDishClick} />
    </div>
  );
}
