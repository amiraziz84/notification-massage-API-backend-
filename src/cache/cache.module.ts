import { Module, Global } from '@nestjs/common';
import { CacheModule as NestCacheModule } from '@nestjs/cache-manager';
import { CacheService } from './cache.service';

@Global() //  Global so that it can be used anywhere without import
@Module({
  imports: [
    NestCacheModule.register({
      isGlobal: true, // optional redundancy
      ttl: 60 * 5, //  default cache time: 5 minutes
      max: 100, // store up to 100 items
    }),
  ],
  providers: [CacheService],
  exports: [CacheService],
})
export class CacheModule {}
