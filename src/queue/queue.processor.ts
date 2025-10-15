import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';

@Processor('notification') // same queue name
export class QueueProcessor {
  
  // ye job run hoti hai jab "sendNotification" add hoti hai
  @Process('sendNotification')
  async handleNotification(job: Job) {
    const { title, message } = job.data;
    console.log(` Sending notification: ${title} - ${message}`);
    // TODO: Add WebSocket emit logic here (real-time push)
  }

  //  ye job run hoti hai jab "sendWelcomeEmail" add hoti hai
  @Process('sendWelcomeEmail')
  async handleWelcomeEmail(job: Job) {
    const { email, name } = job.data;
    console.log(` Sending welcome email to ${email} (Hi, ${name})`);
    // TODO: Add actual email sending logic here (e.g., nodemailer)
  }
}
