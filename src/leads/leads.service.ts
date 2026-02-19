import { Injectable } from '@nestjs/common';
import { CreateLeadDto } from './dto/create-lead.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { AiService } from 'src/ai/ai.service';

@Injectable()
export class LeadsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly aiService: AiService,
  ) {}

  async create(createLeadDto: CreateLeadDto) {
    // 1. Salva o lead inicial (Status: Pendente)
    const lead = await this.prisma.lead.create({
      data: {
        customer_name: createLeadDto.customer_name,
        email: createLeadDto.email,
        message: createLeadDto.message,
        source: createLeadDto.source,
        city: createLeadDto.metadata.city,
        state: createLeadDto.metadata.state,
        status: 'processando',
      },
    });

    // 2. Envia para a IA processar
    try {
      const analysis = await this.aiService.callAi(createLeadDto);

      console.log(analysis);

      // 3. Atualiza o lead com a resposta da IA
      return await this.prisma.lead.update({
        where: { id: lead.id },
        data: {
          score: analysis.score,
          intent: analysis.intent,
          reply_draft: analysis.reply_draft,
          summary: analysis.summary,
          tags: analysis.tags.join(','),
          status: 'concluido',
        },
      });
    } catch (error) {
      // Se a IA falhar, você ainda tem o lead salvo no banco!
      console.error('Erro na IA:', error);
      return lead;
    }
  }
}
