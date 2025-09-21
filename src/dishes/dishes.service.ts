import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDishDto } from './dto/create-dish.dto';
import { UpdateDishDto } from './dto/update-dish.dto';
import { DishEntity } from './persistence/dish.entity';
import { IngredientEntity } from './persistence/ingredient.entity';

@Injectable()
export class DishesService {
  constructor(
    @InjectRepository(DishEntity)
    private readonly dishesRepository: Repository<DishEntity>,
    @InjectRepository(IngredientEntity)
    private readonly ingredientsRepository: Repository<IngredientEntity>,
  ) {}

  async findAll(): Promise<DishEntity[]> {
    return this.dishesRepository.find();
  }

  async findOne(id: string): Promise<DishEntity> {
    const dish = await this.dishesRepository.findOne({ where: { id } });
    if (!dish) {
      throw new NotFoundException('Dish not found');
    }
    return dish;
  }

  async create(dto: CreateDishDto): Promise<DishEntity> {
    const dish = this.dishesRepository.create({
      name: dto.name,
      type: dto.type,
      note: dto.note ?? null,
      ingredients: dto.ingredients?.map((ing) =>
        this.ingredientsRepository.create({
          name: ing.name,
          quantity: ing.quantity,
          unit: ing.unit,
        }),
      ),
    });
    return this.dishesRepository.save(dish);
  }

  async update(id: string, dto: UpdateDishDto): Promise<DishEntity> {
    const existing = await this.dishesRepository.findOne({ where: { id } });
    if (!existing) throw new NotFoundException('Dish not found');

    existing.name = dto.name ?? existing.name;
    existing.type = (dto.type as any) ?? existing.type;
    existing.note = dto.note ?? existing.note;

    if (dto.ingredients) {
      existing.ingredients = dto.ingredients.map((ing) =>
        this.ingredientsRepository.create({
          name: ing.name,
          quantity: ing.quantity,
          unit: ing.unit,
          dish: existing,
        }),
      );
    }

    return this.dishesRepository.save(existing);
  }

  async remove(id: string): Promise<void> {
    const found = await this.dishesRepository.findOne({ where: { id } });
    if (!found) throw new NotFoundException('Dish not found');
    await this.dishesRepository.remove(found);
  }
}
