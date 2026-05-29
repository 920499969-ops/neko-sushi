export interface DishCategory {
  id: string;
  labelKey: string;
  icon: string;
}

export interface DishSize {
  label: string;
  price: number;
}

export interface DishIngredient {
  nameKey: string;
  isHighlight: boolean;
}

export interface Dish {
  id: string;
  nameKey: string;
  nameJp: string;
  category: string;
  imageUrl: string;
  thumbUrl: string;
  sizes: DishSize[];
  descKey: string;
  ingredients: DishIngredient[];
  allergens: string[];
  isRecommended: boolean;
  isSeasonal: boolean;
  isVegetarian: boolean;
  pairingKey?: string;
  prepTimeKey?: string;
}
