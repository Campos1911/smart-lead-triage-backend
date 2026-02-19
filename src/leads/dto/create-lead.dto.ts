import { IsObject, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

// 1. Crie uma classe para o objeto aninhado
class MetadataDto {
  @IsString()
  city: string;

  @IsString()
  state: string;
}

export class CreateLeadDto {
  @IsString()
  customer_name: string;

  @IsString()
  email: string;

  @IsString()
  source: string;

  @IsString()
  message: string;

  // 2. Use ValidateNested e @Type para garantir a validação interna
  @IsObject()
  @ValidateNested()
  @Type(() => MetadataDto)
  metadata: MetadataDto;
}
