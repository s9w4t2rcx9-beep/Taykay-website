import { Injectable } from '@nestjs/common';
import { User, Role } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  // In-memory store for demo purposes
  // Replace with database in production
  private users: User[] = [];
  private idCounter = 1;

  async findByEmail(email: string): Promise<User | undefined> {
    return this.users.find((user) => user.email === email);
  }

  async findById(id: string): Promise<User | undefined> {
    return this.users.find((user) => user.id === id);
  }

  async create(
    email: string,
    password: string,
    name: string,
  ): Promise<Omit<User, 'password'>> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const now = new Date();

    const user: User = {
      id: String(this.idCounter++),
      email,
      password: hashedPassword,
      name,
      roles: [Role.User],
      createdAt: now,
      updatedAt: now,
    };

    this.users.push(user);

    const { password: _, ...result } = user;
    return result;
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.password);
  }
}
