import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { CategoriesModule } from './categories/categories.module';
import { ArticlesModule } from './articles/articles.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'dot_indonesia_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    CategoriesModule,
    ArticlesModule,
    AuthModule,
  ],
  controllers: [AppController],
})
export class AppModule {}