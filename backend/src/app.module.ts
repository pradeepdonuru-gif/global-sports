import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store';
import { MatchesModule } from './matches/matches.module';
import { LiveGateway } from './gateway/live.gateway';
import { SocialModule } from './social/social.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CacheModule.register({
      isGlobal: true,
      // @ts-ignore - redis store types
      store: redisStore,
      url: process.env.REDIS_URL,
      ttl: 60, // seconds
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      autoLoadEntities: true,
      synchronize: true, // false in prod
      ssl: { rejectUnauthorized: false },
    }),
    MatchesModule,
    SocialModule,
  ],
  providers: [LiveGateway],
})
export class AppModule {}
