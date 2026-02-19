import { PartialType } from '@nestjs/mapped-types';
import { CallAiDto } from './call-ai.dto';

export class UpdateAiDto extends PartialType(CallAiDto) {}
