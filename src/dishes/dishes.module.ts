import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DishesController } from './dishes.controller';
import { DishesService } from './dishes.service';
import { DishEntity } from './persistence/dish.entity';
import { IngredientEntity } from './persistence/ingredient.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DishEntity, IngredientEntity])],
  controllers: [DishesController],
  providers: [DishesService],
})
export class DishesModule {}
