import { Controller, Get, Post, Body, Query, Param, Req, Res } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { CategoriesService } from '../categories/categories.service';
import { Request, Response } from 'express';

@Controller('articles')
export class ArticlesController {
  constructor(
    private readonly articlesService: ArticlesService,
    private readonly categoriesService: CategoriesService,
  ) {}

  @Get()
  async findAll(
    @Query('search') search: string, 
    @Query('error') error: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const articles = await this.articlesService.findAll(search);
    const categories = await this.categoriesService.findAll();

    if (req.accepts('html', 'json') === 'json' || req.headers['accept'] === 'application/json') {
      return res.json({ success: true, data: articles });
    }

    return res.render('articles/index', { 
      articles, 
      categories, 
      search: search || '', 
      error: error || null 
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request, @Res() res: Response) {
    const article = await this.articlesService.findOne(+id);

    if (req.accepts('html', 'json') === 'json' || req.headers['accept'] === 'application/json') {
      if (!article) return res.status(404).json({ success: false, message: 'Artikel tidak ditemukan' });
      return res.json({ success: true, data: article });
    }

    return res.render('articles/detail', { article });
  }

  @Post()
  async create(
    @Body() body: { title: string; content: string; categoryId: string },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const isExist = await this.articlesService.findOneByTitle(body.title);
    const errorMessage = `Artikel dengan judul "${body.title}" sudah ada, mohon gunakan judul lain`;

    if (isExist) {
      if (req.accepts('html', 'json') === 'json' || req.headers['accept'] === 'application/json') {
        return res.status(400).json({ success: false, message: errorMessage });
      }
      return res.redirect(`/articles?error=${encodeURIComponent(errorMessage)}`);
    }

    const newArticle = await this.articlesService.create(body.title, body.content, +body.categoryId);

    if (req.accepts('html', 'json') === 'json' || req.headers['accept'] === 'application/json') {
      return res.status(201).json({ success: true, data: newArticle });
    }

    return res.redirect('/articles');
  }
}