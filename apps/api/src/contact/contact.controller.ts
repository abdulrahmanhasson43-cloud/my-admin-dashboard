import { Body, Controller, Get, HttpCode, Post, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Throttle } from '@nestjs/throttler';
import { Repository } from 'typeorm';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateContactDto } from './contact.dto';
import { ContactMessage } from './contact.entity';

@Controller('contact')
export class ContactController {
  constructor(@InjectRepository(ContactMessage) private readonly repo: Repository<ContactMessage>) {}

  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @HttpCode(201)
  @Post()
  async send(@Body() dto: CreateContactDto) {
    await this.repo.save(this.repo.create(dto));
    return { ok: true };
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  list() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }
}
