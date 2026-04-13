import bcrypt from 'bcryptjs';
import { Role, User } from '@prisma/client';
import { signToken } from '@/lib/auth';
import { CreateUserDto, UpdateUserDto } from './users.dto';
import { UsersRepository } from './users.repository';

export class UsersService {
  constructor(private readonly usersRepository: UsersRepository = new UsersRepository()) {}

  async create(dto: CreateUserDto): Promise<User> {
    const existing = await this.usersRepository.findByEmail(dto.email);
    if (existing) {
      throw new Error('Email already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    return this.usersRepository.create({
      name: dto.name,
      lastName: dto.lastName,
      dni: dto.dni,
      email: dto.email,
      phone: dto.phone,
      profilePhoto: dto.profilePhoto,
      customFields: dto.customFields,
      passwordHash,
      role: dto.role ?? Role.USER
    });
  }

  async list(): Promise<User[]> {
    return this.usersRepository.findMany();
  }

  async getById(id: string): Promise<User> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    await this.getById(id);
    return this.usersRepository.update(id, dto);
  }

  async delete(id: string): Promise<void> {
    await this.getById(id);
    await this.usersRepository.delete(id);
  }

  async login(email: string, password: string): Promise<{ token: string }> {
    const user = await this.usersRepository.findByEmail(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw new Error('Invalid credentials');
    }

    return { token: signToken(user.id, user.role) };
  }
}
