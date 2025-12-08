import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Role, Prisma } from '@prisma/client';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) {}

  async createRole(data: Prisma.RoleCreateInput): Promise<Role> {
    return this.prisma.role.create({ data });
  }

  async findAllRoles(): Promise<Role[]> {
    return this.prisma.role.findMany();
  }

  async findRoleById(id: number): Promise<Role | null> {
    return this.prisma.role.findUnique({ where: { id } });
  }

  async updateRole(id: number, data: Prisma.RoleUpdateInput): Promise<Role> {
    return this.prisma.role.update({ where: { id }, data });
  }

  async deleteRole(id: number): Promise<Role> {
    return this.prisma.role.delete({ where: { id } });
  }
}