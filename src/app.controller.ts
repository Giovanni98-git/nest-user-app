import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UserService } from './app.service';
import { User } from 'type';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('')
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'Returns all users' })
  getAllUsers(): User[] | undefined {
    return this.userService.getAllUsers();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'User ID' })
  @ApiResponse({ status: 200, description: 'Returns the user' })
  @ApiResponse({ status: 404, description: 'User not found' })
  getUserById(@Param('id') id: string): User | undefined | { message: string } {
    return this.userService.getUserById(+id);
  }

  @Post('create')
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'John Doe' },
        email: { type: 'string', example: 'john@example.com' },
        phone: { type: 'string', example: '+1234567890' },
        imageUrl: { type: 'string', example: 'https://example.com/avatar.jpg' },
      },
      required: ['name', 'email', 'phone', 'imageUrl'],
    },
  })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 400, description: 'Missing required fields' })
  createUser(@Body() user: Partial<User>): User | { message: string } {
    const userData = user;
    if (
      !userData.name ||
      !userData.email ||
      !userData.phone ||
      !userData.imageUrl
    ) {
      return { message: 'Name, email, phone and imageUrl are required' };
    }
    return this.userService.createUser(userData);
  }

  @Put('update/:id')
  @ApiOperation({ summary: 'Update a user' })
  @ApiParam({ name: 'id', type: Number, description: 'User ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'John Updated', nullable: true },
        email: {
          type: 'string',
          example: 'updated@example.com',
          nullable: true,
        },
        phone: { type: 'string', example: '+0987654321', nullable: true },
        imageUrl: {
          type: 'string',
          example: 'https://example.com/new-avatar.jpg',
          nullable: true,
        },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 400, description: 'No fields to update' })
  updateUser(
    @Param('id') id: string,
    @Body() user: Partial<User>,
  ): User | undefined | { message: string } {
    return this.userService.updateUser(+id, user);
  }

  @Delete('delete/:id')
  @ApiOperation({ summary: 'Delete a user' })
  @ApiParam({ name: 'id', type: Number, description: 'User ID' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  deleteUserById(
    @Param('id') id: string,
  ): User[] | undefined | { message: string } {
    return this.userService.deleteUserById(+id);
  }
}
