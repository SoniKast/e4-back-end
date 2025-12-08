import { Module } from '@nestjs/common';
import { SalarieController } from './salarie.controller';
import { SalarieGrpcClient } from '../grpc-clients/salarie.client';

@Module({
  controllers: [SalarieController],
  providers: [SalarieGrpcClient],
  exports: [SalarieGrpcClient],
})
export class SalarieModule {}