import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { CallAiDto } from './dto/call-ai.dto';

@Injectable()
export class AiService {
  private genAI: GoogleGenerativeAI;
  private model: GenerativeModel;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    this.genAI = new GoogleGenerativeAI(apiKey as string);

    // Inicializa o modelo no constructor para reutilização
    this.model = this.genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: { responseMimeType: 'application/json' },
    });
  }

  async callAi(callAiDto: CallAiDto) {
    const prompt = `
    "Você é um Agente de Triagem de Leads de alta performance. Sua tarefa é analisar o 'message' de um lead e extrair dados estruturados.
    **Regras de Negócio:**
    
    Mensagem enviada pelo lead: ${callAiDto.message}

    1. Classifique a urgência de 1 a 5.
    2. Identifique a intenção (Dúvida, Orçamento, Reclamação).
    3. Resuma o problema em uma frase curta.
    4. Gere um 'reply_draft' profissional e empático em Português.
    
    **IMPORTANTE:** Responda APENAS em JSON seguindo este esquema:
    {
    'score': number,
    'intent': string,
    'summary': string,
    'reply_draft': string,
    'tags': string[]
    }"`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = result.response;

      // No Nest, retornamos o objeto diretamente para o Controller
      return JSON.parse(response.text());
    } catch (error) {
      console.error('Erro na verificação Gemini:', error);
      throw new InternalServerErrorException(
        'Falha ao processar análise de IA',
      );
    }
  }
}
