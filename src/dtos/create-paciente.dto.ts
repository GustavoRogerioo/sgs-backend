import { IsNotEmpty, IsString, Length, IsOptional, IsDateString } from "class-validator";

export class CreatePacienteDTO {
  @IsNotEmpty()
  @IsString()
  nome!: string;

  @IsNotEmpty()
  @IsString()
  @Length(11, 11, { message: "CPF deve ter 11 dígitos" })
  cpf!: string;

  @IsOptional()
  @IsDateString({}, { message: "dataNascimento deve ser uma data ISO" })
  dataNascimento?: string;
}
