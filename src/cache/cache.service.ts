import { Injectable, Inject } from '@nestjs/common';
import type { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';

@Injectable()
export class CacheService {
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}

  // Get data from cache
  async get<T>(key: string): Promise<T | undefined> {
    return this.cacheManager.get<T>(key);
  }

  // Set data into cache
  async set<T>(key: string, value: T, ttl = 300): Promise<void> {
    await this.cacheManager.set(key, value, ttl);
    console.log(` Cached: ${key}`);
  }

  // Delete specific cache key
  async del(key: string): Promise<void> {
    await this.cacheManager.del(key);
    console.log(` Cache cleared: ${key}`);
  }

  // Clear all cache (safe type assertion)
  async reset(): Promise<void> {
    const cacheWithReset = this.cacheManager as Cache & { reset?: () => Promise<void> };
    if (cacheWithReset.reset) {
      await cacheWithReset.reset();
      console.log(' All cache cleared');
    } else {
      console.log(' This cache store does not support reset()');
    }
  }
}
