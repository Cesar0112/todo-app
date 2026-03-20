import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodoModule } from './todo/todo.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'postgres',
    host: process.env.DB_HOST ?? '10.12.24.33',
    port: parseInt(process.env.DB_PORT ?? '5434'),
    username: process.env.DB_USER ?? 'postgres',
    password: process.env.DB_PASS ?? 'postgres',
    database: process.env.DB_NAME ?? 'todo_db',
    synchronize: true,
    autoLoadEntities: true,
    logging: process.env.NODE_ENV === 'development',
  }), TodoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
