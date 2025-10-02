import { Injectable } from '@nestjs/common';
import { User } from 'type';
import { users } from './data';
import { getCurrentUser } from './helpers';

@Injectable()
export class UserService {
  // get All users
  getAllUsers(): User[] {
    return users;
  }

  // get user by ID
  getUserById(id: number): User | undefined | { message: string } {
    const user = getCurrentUser(id);
    return user ? user : { message: `User not available with id ${id}` };
  }

  // create a new user
  createUser(user: Partial<User>): User {
    const newID = users[users.length - 1].id + 1;
    const newUser: User = {
      id: newID,
      name: user.name ?? '',
      email: user.email ?? '',
      phone: user.phone ?? '',
      imageUrl: user.imageUrl ?? '',
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    return newUser;
  }

  // update a user
  updateUser(
    userId: number,
    updateUserFields: Partial<User>,
  ): User | undefined | { message: string } {
    // check if the request body is empty
    if (Object.keys(updateUserFields).length === 0) {
      return { message: `Please provide fields to update` };
    }
    const currentUser = getCurrentUser(userId);
    if (!currentUser) {
      return { message: `User not available with id ${userId}` };
    }
    const updateUser = {
      id: userId,
      name: updateUserFields.name ?? currentUser.name,
      email: updateUserFields.email ?? currentUser.email,
      phone: updateUserFields.phone ?? currentUser.phone,
      imageUrl: updateUserFields.imageUrl ?? currentUser.imageUrl,
      createdAt: currentUser.createdAt,
      updateAt: new Date().toISOString(),
    };
    users[userId - 1] = updateUser;
    return updateUser;
  }

  // delete a user
  deleteUserById(id: number): User[] | undefined | { message: string } {
    const currentUser = getCurrentUser(id);
    if (!currentUser) {
      return { message: `User not available with id ${id}` };
    }
    const newUsers = users.filter((user) => user.id !== id);
    return newUsers;
  }
}
