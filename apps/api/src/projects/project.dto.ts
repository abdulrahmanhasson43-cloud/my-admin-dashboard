import { PartialType } from '@nestjs/mapped-types';
import { ArrayMaxSize, ArrayMinSize, IsArray, IsBoolean, IsInt, IsOptional, IsString, IsUrl, Matches } from 'class-validator';

export class CreateProjectDto {
  @IsString() @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'slug must be lowercase words joined by hyphens' }) slug: string;
  @IsString() title: string;
  @IsString() category: string;
  @IsString() year: string;
  @IsString() location: string;
  @IsString() role: string;
  @IsString() area: string;
  @IsString() summary: string;
  @IsString() description: string;
  @IsArray() @ArrayMinSize(4) @ArrayMaxSize(4) @Matches(/^#[0-9a-fA-F]{6}$/, { each: true }) palette: string[];
  @IsOptional() @IsUrl({ require_tld: false }) coverUrl?: string;
  @IsOptional() @IsArray() @IsUrl({ require_tld: false }, { each: true }) gallery?: string[];
  @IsOptional() @IsInt() sortOrder?: number;
  @IsOptional() @IsBoolean() published?: boolean;
}

export class UpdateProjectDto extends PartialType(CreateProjectDto) {}
