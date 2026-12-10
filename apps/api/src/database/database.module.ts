import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

/** NestJS là nơi duy nhất truy cập database; mọi module dùng PrismaService từ đây. */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class DatabaseModule {}
