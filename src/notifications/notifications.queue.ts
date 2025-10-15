import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { Queue } from 'bullmq';

@Injectable()
export class NotificationsQueue implements OnModuleInit {
  private readonly logger = new Logger(NotificationsQueue.name);
  private notificationsQueue: Queue;

  onModuleInit() {
    // Initialize BullMQ Queue
    this.notificationsQueue = new Queue('notifications', {
      connection: {
        host: 'localhost',
        port: 6379,
        maxRetriesPerRequest: null, // ✅ mandatory for BullMQ v5+
      },
    });

    this.logger.log('NotificationsQueue initialized');
  }

  // Add a job to the queue
  async addNotificationJob(data: any) {
    await this.notificationsQueue.add('sendNotification', data);
    this.logger.log(`Job added to notifications queue: ${JSON.stringify(data)}`);
  }
}
