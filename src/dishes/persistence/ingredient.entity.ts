import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { DishEntity } from './dish.entity.js';

@Entity('ingredients')
export class IngredientEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'numeric' })
  quantity: number;

  @Column({ type: 'varchar', length: 50 })
  unit: string;

  @ManyToOne(() => DishEntity, (dish) => dish.ingredients, {
    onDelete: 'CASCADE',
  })
  dish: DishEntity;
}
