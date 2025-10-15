import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { NotificationsModule } from './notifications/notifications.module';
import { QueueModule } from './queue/queue.module';
import { CacheModule } from './cache/cache.module';
import { UploadModule } from './upload/upload.module';
import { BullModule } from '@nestjs/bull';
import { RedisModule } from './redis/redis.module';
import { MessagesModule } from './messages/messages.module';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    NotificationsModule,
    QueueModule,
    CacheModule,
    UploadModule,
    BullModule.forRoot({
      redis: {
        host: 'localhost',
        port: 6379,
        maxRetriesPerRequest: null, // ✅ BullMQ fix
      },
    }),
    RedisModule,
    MessagesModule,
  ],
})
export class AppModule {}
