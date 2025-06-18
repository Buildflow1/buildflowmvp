import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';
import { Stage } from '../projects/stage.entity';
import { ReportType } from '../../../types'; // Assuming types.ts is in the parent directory

@Entity('project_reports')
export class ProjectReport {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'project_id' })
  projectId: string;

  @ManyToOne(() => Project)
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({ name: 'generated_by_user_id', nullable: true })
  generatedByUserId?: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'generated_by_user_id' })
  generatedBy?: User;

  @Column({
    type: 'enum',
    enum: ReportType,
  })
  reportType: ReportType;

  @Column({ type: 'timestamp with time zone' })
  generatedAt: Date;

  @Column()
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ name: 'covered_period_start', type: 'date', nullable: true })
  coveredPeriodStart?: string;

  @Column({ name: 'covered_period_end', type: 'date', nullable: true })
  coveredPeriodEnd?: string;

  @Column({ name: 'related_stage_id', nullable: true })
  relatedStageId?: string;

  @ManyToOne(() => Stage, { nullable: true })
  @JoinColumn({ name: 'related_stage_id' })
  relatedStage?: Stage;
}