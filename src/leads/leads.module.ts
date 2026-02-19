import { Module } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { LeadsController } from './leads.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AiModule } from 'src/ai/ai.module';

@Module({
  controllers: [LeadsController],
  providers: [LeadsService],
  imports: [PrismaModule, AiModule],
})
export class LeadsModule {}
