import { Controller, Get, Res, Render } from '@nestjs/common';
import { type Response } from 'express';

@Controller()
export class AppController {
  @Get()
  index(@Res() res: Response) {
    return res.redirect('/auth/login');
  }

  @Get('dashboard')
  @Render('dashboard')
  getDashboard() {
    return { title: 'Selamat Datang di Admin Panel' };
  }
}