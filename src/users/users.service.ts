// src/users/users.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { QueueService } from 'src/queue/queue.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly queueService: QueueService,
  ) {}

  //  CREATE USER
  async createUsers(name: string, email: string, password: string) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) throw new ConflictException('Email already exists');

    const newUser = await this.prisma.user.create({
      data: { name, email, password },
    });

    // Send welcome email using queue
    await this.queueService.addEmailJob({
      to: newUser.email,
      subject: 'Welcome!',
      message: `Hello ${newUser.name}, welcome to our platform!`,
      metadata: { userId: newUser.id },
    });

    return newUser;
  }

  //  GET ALL USERS
  async getAllUsers() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  //  GET ONE USER BY ID
  async getUserById(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  //  UPDATE USER
  async updateUser(id: number, name?: string) {
    await this.getUserById(id); // verify user exists
    return this.prisma.user.update({
      where: { id },
      data: { name },
    });
  }

  // ✅ DELETE USER
  async deleteUser(id: number) {
    await this.getUserById(id);
    return this.prisma.user.delete({ where: { id } });
  }
}
