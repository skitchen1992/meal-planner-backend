import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { IngredientEntity } from './ingredient.entity.js';

@Entity('dishes')
export class DishEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 50 })
  type: 'Завтрак' | 'Обед' | 'Ужин';

  @Column({ type: 'text', nullable: true })
  note?: string | null;

  @OneToMany(
    () => IngredientEntity,
    (ingredient: IngredientEntity) => ingredient.dish,
    {
      cascade: true,
      eager: true,
      orphanedRowAction: 'delete',
    },
  )
  ingredients: IngredientEntity[];
}
