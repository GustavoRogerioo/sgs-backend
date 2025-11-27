import { IsNotEmpty, IsUUID, IsOptional, IsString, IsDateString } from "class-validator";

export class ScheduleConsultaDTO {
  @IsNotEmpty()
  @IsUUID()
  pacienteId!: string;

  @IsNotEmpty()
  @IsUUID()
  profissionalId!: string;

  @IsNotEmpty()
  @IsDateString({}, { message: "dataHora deve ser uma string ISO" })
  dataHora!: string;

  @IsOptional()
  @IsString()
  motivo?: string;
}
