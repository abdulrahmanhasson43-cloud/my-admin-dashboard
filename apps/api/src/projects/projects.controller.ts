import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateProjectDto, UpdateProjectDto } from './project.dto';
import { ProjectsService } from './projects.service';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get() list() { return this.projects.findPublished(); }
  @Get(':slug') one(@Param('slug') slug: string) { return this.projects.findBySlug(slug); }

  @UseGuards(JwtAuthGuard) @Post() create(@Body() dto: CreateProjectDto) { return this.projects.create(dto); }
  @UseGuards(JwtAuthGuard) @Patch(':id') update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateProjectDto) { return this.projects.update(id, dto); }
  @UseGuards(JwtAuthGuard) @HttpCode(204) @Delete(':id') remove(@Param('id', ParseUUIDPipe) id: string) { return this.projects.remove(id); }
}
