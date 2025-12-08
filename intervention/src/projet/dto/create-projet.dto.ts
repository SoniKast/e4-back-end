import { IsString, IsNotEmpty, Length, IsInt, IsPositive, IsOptional } from 'class-validator';

export class CreateProjetDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  nom: string;

  @IsInt()
  @IsPositive()
  dureeTotale: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;
}