import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { QueueService } from 'src/queue/queue.service';
import { NotificationsGateway } from './notifications.gateway';

@Injectable()
export class NotificationsService {
  constructor(
    private prisma: PrismaService,
    private queueService: QueueService,
    private gateway: NotificationsGateway,
  ) {}

  // store + emit + queue
  async createNotification(data: { title: string; message: string; userId?: number }) {
    // save in DB
    const notification = await this.prisma.notification.create({
      data: {
        title: data.title,
        message: data.message,
      },
    });

    // immediately push via WebSocket
    this.gateway.sendNotification('productNotification', notification);

    // add background job to queue
    await this.queueService.addNotificationJob(notification);

    return notification;
  }

  async getAll() {
    return this.prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
