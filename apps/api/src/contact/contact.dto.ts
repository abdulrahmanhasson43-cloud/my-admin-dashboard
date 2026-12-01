import { IsEmail, IsString, Length } from 'class-validator';

export class CreateContactDto {
  @IsString() @Length(2, 120) name: string;
  @IsEmail() @Length(5, 200) email: string;
  @IsString() @Length(10, 4000) message: string;
}
