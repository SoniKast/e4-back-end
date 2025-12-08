import { Module } from '@nestjs/common';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';
import { PrismaService } from '../prisma.service';

@Module({
  providers: [RoleService, PrismaService],
  controllers: [RoleController],
  exports: [RoleService],
})
export class RoleModule {}