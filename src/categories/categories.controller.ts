import { Controller, Get, Post, Body, Query, Param, Req, Res } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Request, Response } from 'express';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  async findAll(
    @Query('search') search: string, 
    @Query('error') error: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const categories = await this.categoriesService.findAll(search);
    
    if (req.accepts('html', 'json') === 'json' || req.headers['accept'] === 'application/json') {
      return res.json({ success: true, data: categories });
    }
    return res.render('categories/index', { 
      categories, 
      search: search || '', 
      error: error || null 
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request, @Res() res: Response) {
    const category = await this.categoriesService.findOne(+id);

    if (req.accepts('html', 'json') === 'json' || req.headers['accept'] === 'application/json') {
      if (!category) return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan' });
      return res.json({ success: true, data: category });
    }

    return res.render('categories/detail', { category });
  }

  @Post()
  async create(
    @Body() body: { name: string; description: string }, 
    @Req() req: Request,
    @Res() res: Response
  ) {
    const isExist = await this.categoriesService.findOneByName(body.name);
    const errorMessage = `Kategori "${body.name}" sudah ada, mohon untuk membuat kategori lain yang belum ada`;

    if (isExist) {
      if (req.accepts('html', 'json') === 'json' || req.headers['accept'] === 'application/json') {
        return res.status(400).json({ success: false, message: errorMessage });
      }
      return res.redirect(`/categories?error=${encodeURIComponent(errorMessage)}`);
    }

    const newCategory = await this.categoriesService.create(body.name, body.description);

    if (req.accepts('html', 'json') === 'json' || req.headers['accept'] === 'application/json') {
      return res.status(201).json({ success: true, data: newCategory });
    }

    return res.redirect('/categories');
  }
}