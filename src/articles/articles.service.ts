import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, ILike } from 'typeorm';
import { Article } from './entities/article.entity';

@Injectable()
export class ArticlesService {
  constructor(
    @InjectRepository(Article)
    private articleRepository: Repository<Article>,
  ) {}

  async findOneByTitle(title: string): Promise<Article | null> {
    return await this.articleRepository.findOne({
      where: { title: ILike(title) }
    });
  }

  async findAll(search?: string): Promise<Article[]> {
    if (search) {
      return await this.articleRepository.find({
        where: [{ title: Like(`%${search}%`) }, { content: Like(`%${search}%`) }],
        relations: { category: true },
      });
    }
    return await this.articleRepository.find({ relations: { category: true } });
  }

  async findOne(id: number): Promise<Article | null> {
    return await this.articleRepository.findOne({ where: { id }, relations: { category: true } });
  }

  async create(title: string, content: string, categoryId: number): Promise<Article> {
    const newArticle = this.articleRepository.create({ title, content, category: { id: categoryId } });
    return await this.articleRepository.save(newArticle);
  }
}