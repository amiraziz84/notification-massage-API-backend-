// src/notifications/notifications.controller.ts
import { Controller, Post, Body, Get } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  // Send welcome email / create notification
  @Post('email')
  async sendWelcomeEmail(@Body() body: { title?: string; message?: string; userId?: number; name?: string }) {
    // Default fallback for title/message if not provided
    const title = body.title || 'Welcome!';
    const message = body.message || `Hi ${body.name || 'User'}, welcome to our platform!`;

    const notification = await this.notificationsService.createNotification({
      title,
      message,
      userId: body.userId,
    });

    return { success: true, notification };
  }

  // Get all notifications
  @Get()
  async getAllNotifications() {
    return this.notificationsService.getAll();
  }
}
