import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "./prisma/prisma.service";
import * as bcrypt from "bcryptjs";

@Injectable()
export class usersService {
  constructor(private prisma: PrismaService) {}

  //  Create new user (register)
  async createUser(name: string, email: string, password: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await this.prisma.user.create({
      data: { name, email, password: hashedPassword },
    });
    return user;
  }

  //  Get all users
  async getAllUsers() {
    return this.prisma.user.findMany();
  }

  //  Get single user by ID
  async getUserById(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  //  Update user info
  async updateUser(id: number, name?: string) {
    return this.prisma.user.update({
      where: { id },
      data: { name },
    });
  }

  // Delete user
  async deleteUser(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }
}
