import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const envPath = resolve(process.cwd(), '.env');
if (existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(envPath);
}

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'mysql',
        host: process.env.DB_HOST ?? '50.116.112.16',
        port: Number(process.env.DB_PORT ?? 3306),
        username: process.env.DB_USER ?? 'vitali04_fitadm',
        password: process.env.DB_PASSWORD ?? '67fitfriend',
        database: process.env.DB_NAME ?? 'vitali04_fitfriends',
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
