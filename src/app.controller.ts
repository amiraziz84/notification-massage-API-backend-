import { Controller, Get, Post, Put, Delete, Body, Param } from "@nestjs/common";
import { UsersService } from "./users/users.service";


@Controller("users")
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post()
  createUsers(@Body() body: { name: string; email: string; password: string }) {
    return this.usersService.createUsers(body.name, body.email, body.password);
  }

  @Get()
  getAllUsers() {
    return this.usersService.getAllUsers();
  }

  @Get(":id")
  getUserById(@Param("id") id: string) {
    return this.usersService.getUserById(Number(id));
  }

  @Put(":id")
  updateUser(@Param("id") id: string, @Body() body: { name?: string }) {
    return this.usersService.updateUser(Number(id), body.name);
  }

  @Delete(":id")
  deleteUser(@Param("id") id: string) {
    return this.usersService.deleteUser(Number(id));
  }
}
