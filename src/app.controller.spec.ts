import { Controller, Get, Render } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  index() {
    return { url: '/auth/login' };
  }

  @Get('dashboard')
  @Render('dashboard')
  getDashboard() {
    return { title: 'Selamat Datang di Admin Panel' };
  }
}