// src/redis/redis.service.ts
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private client: Redis;

  onModuleInit() {
    this.client = new Redis({
      host: '127.0.0.1', // Redis server host
      port: 6379,        // default Redis port
      password: '',      // agar password hai
    });

    this.client.on('connect', () => console.log('Redis connected '));
    this.client.on('error', (err) => console.error('Redis error ', err));
  }

  onModuleDestroy() {
    this.client.quit();
  }

  async set(key: string, value: any, expireInSeconds?: number) {
    if (expireInSeconds) {
      await this.client.set(key, JSON.stringify(value), 'EX', expireInSeconds);
    } else {
      await this.client.set(key, JSON.stringify(value));
    }
  }

  async get(key: string) {
    const data = await this.client.get(key);
    return data ? JSON.parse(data) : null;
  }

  async del(key: string) {
    await this.client.del(key);
  }
}
