import { ConflictException, Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProjectDto, UpdateProjectDto } from './project.dto';
import { Project } from './project.entity';
import { PROJECTS_DATA } from './seed';

@Injectable()
export class ProjectsService implements OnModuleInit {
  private readonly log = new Logger(ProjectsService.name);
  constructor(@InjectRepository(Project) private readonly repo: Repository<Project>) {}

  /** Fills an empty database with sample projects so the site is never blank. */
  async onModuleInit() {
    // RESEED=true wipes the table once and loads the bundled projects again (use after changing seed.ts).
    if (process.env.RESEED === 'true') await this.repo.clear();
    if ((await this.repo.count()) > 0) return;
    await this.repo.save(PROJECTS_DATA.map((p) => this.repo.create({ ...p, palette: [...p.palette] })));
    this.log.log(`Seeded ${PROJECTS_DATA.length} projects`);
  }

  findPublished() {
    return this.repo.find({ where: { published: true }, order: { sortOrder: 'ASC', createdAt: 'DESC' } });
  }

  async findBySlug(slug: string) {
    const project = await this.repo.findOne({ where: { slug, published: true } });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async create(dto: CreateProjectDto) {
    if (await this.repo.exist({ where: { slug: dto.slug } })) throw new ConflictException('Slug already in use');
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: string, dto: UpdateProjectDto) {
    const project = await this.repo.findOne({ where: { id } });
    if (!project) throw new NotFoundException('Project not found');
    return this.repo.save(Object.assign(project, dto));
  }

  async remove(id: string) {
    const res = await this.repo.delete(id);
    if (!res.affected) throw new NotFoundException('Project not found');
  }
}
