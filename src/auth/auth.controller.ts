import { Controller, Get, Post, Body, Res, Render } from '@nestjs/common';
import { type Response } from 'express';

@Controller('auth')
export class AuthController {
  @Get('login')
  @Render('login')
  showLogin() {
    return { layout: false, error: null };
  }

  @Post('login')
  handleLogin(@Body() body: any, @Res() res: Response) {
    const { username, password } = body;
    if (username === 'admin' && password === 'admin123') {
      return res.redirect('/dashboard');
    }
    return res.render('login', { layout: false, error: 'Username atau Password Salah!' });
  }

  @Get('logout')
  logout(@Res() res: Response) {
    return res.redirect('/auth/login');
  }
}