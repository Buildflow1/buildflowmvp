import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import {
  IssueStatus,
  IssuePriority,
  Issue as IssueInterface,
} from '../types'; // Assuming types.ts is one level up

import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';
import { Stage } from '../projects/stage.entity';
import { SiteMedia } from '../media/site-media.entity';
import { ComplianceChecklistItem } from '../compliance/compliance-checklist-item.entity';

@Entity('issues')
export class Issue implements IssueInterface {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  projectId: string;

  @ManyToOne(() => Project, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column()
  reportedByUserId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'reportedByUserId' })
  reportedBy: User;

  @Column({ type: 'timestamp with time zone' })
  reportedAt: string;

  @Column({ type: 'timestamp with time zone', nullable: true })
  updatedAt?: string;

  @Column({ nullable: true })
  assignedToUserId?: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'assignedToUserId' })
  assignedTo?: User;

  @Column({ type: 'enum', enum: IssueStatus, default: IssueStatus.OPEN })
  status: IssueStatus;

  @Column({ type: 'enum', enum: IssuePriority })
  priority: IssuePriority;

  @Column({ nullable: true })
  stageId?: string;

  @ManyToOne(() => Stage, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'stageId' })
  stage?: Stage;

  @Column({ nullable: true })
  locationDescription?: string;

  @ManyToMany(() => SiteMedia)
  @JoinTable({
    name: 'issue_media', // junction table name
    joinColumn: { name: 'issueId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'siteMediaId', referencedColumnName: 'id' },
  })
  relatedMedia: SiteMedia[];

  @Column({ type: 'text', nullable: true })
  resolutionDetails?: string;

  @Column({ type: 'date', nullable: true })
  targetResolutionDate?: string;

  @Column({ nullable: true })
  resolvedByUserId?: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'resolvedByUserId' })
  resolvedBy?: User;

  @Column({ type: 'timestamp with time zone', nullable: true })
  resolvedAt?: string;

  @Column({ nullable: true })
  relatedChecklistItemId?: string;

  @ManyToOne(() => ComplianceChecklistItem, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'relatedChecklistItemId' })
  relatedChecklistItem?: ComplianceChecklistItem;
}