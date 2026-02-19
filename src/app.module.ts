import { Module } from '@nestjs/common';
import { LeadsModule } from './leads/leads.module';
import { AiModule } from './ai/ai.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    LeadsModule,
    AiModule,
    PrismaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
