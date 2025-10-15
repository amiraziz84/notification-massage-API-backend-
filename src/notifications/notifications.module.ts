import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { NotificationsGateway } from './notifications.gateway';
import { NotificationsQueue } from './notifications.queue';
import { PrismaModule } from 'src/prisma/prisma.module';
import { QueueModule } from 'src/queue/queue.module';
import { NotificationsController } from './notifications.controller';

@Module({
  imports: [PrismaModule, QueueModule],
  providers: [NotificationsService, NotificationsGateway, NotificationsQueue],
  exports: [NotificationsService],
  controllers: [NotificationsController],
  
})
export class NotificationsModule {}
