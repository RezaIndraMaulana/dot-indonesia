import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, ILike } from 'typeorm';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async findOneByName(name: string): Promise<Category | null> {
    return await this.categoryRepository.findOne({
      where: { name: ILike(name) }
    });
  }

  async findAll(search?: string): Promise<Category[]> {
    if (search) {
      return await this.categoryRepository.find({ where: { name: Like(`%${search}%`) } });
    }
    return await this.categoryRepository.find();
  }

  async findOne(id: number): Promise<Category | null> {
    return await this.categoryRepository.findOne({ where: { id }, relations: { articles: true } });
  }

  async create(name: string, description: string): Promise<Category> {
    const newCategory = this.categoryRepository.create({ name, description });
    return await this.categoryRepository.save(newCategory);
  }
}