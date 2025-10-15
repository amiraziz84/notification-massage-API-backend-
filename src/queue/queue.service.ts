import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull'; //  using `import type` fixes TS1272

@Injectable()
export class QueueService {
  constructor(@InjectQueue('notification') private notificationQueue: Queue) {}

  // For notifications (used by NotificationsService)
  async addNotificationJob(data: any) {
    await this.notificationQueue.add('sendNotification', data);
    console.log(` Notification job added for: ${data.title}`);
  }

  //  For welcome emails (used by UsersService)
  async addEmailJob(data: any) {
    await this.notificationQueue.add('sendWelcomeEmail', data);
    console.log(`  Email job added for: ${data.to}`);
  }
}
