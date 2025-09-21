export type DishType = 'Завтрак' | 'Обед' | 'Ужин';

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface Dish {
  id: string;
  name: string;
  type: DishType;
  note?: string;
  ingredients: Ingredient[];
}
