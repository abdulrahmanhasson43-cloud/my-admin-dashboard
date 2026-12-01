import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) slug: string;
  @Column() title: string;
  @Column() category: string;
  @Column() year: string;
  @Column() location: string;
  @Column() role: string;
  @Column() area: string;
  @Column('text') summary: string;
  @Column('text') description: string;
  @Column('simple-json') palette: string[];
  @Column({ type: 'varchar', nullable: true }) coverUrl: string | null;
  @Column('simple-json', { default: '[]' }) gallery: string[];
  @Column('int', { default: 0 }) sortOrder: number;
  @Column({ default: true }) published: boolean;
  @CreateDateColumn() createdAt: Date;
}
