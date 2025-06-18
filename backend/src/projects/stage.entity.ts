import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinTable, ManyToMany } from 'typeorm';
import { Project } from './project.entity';
import { Task } from '../tasks/task.entity';
import { ComplianceChecklistItem } from '../compliance/compliance-checklist-item.entity';
import { User } from '../users/user.entity';

export enum StageStatus {
  NOT_STARTED = "טרם התחיל",
  IN_PROGRESS = "בתהליך",
  COMPLETED = "הושלם",
  DELAYED = "מעוכב",
  PENDING_REVIEW = "בבדיקה"
}

export type StageComplianceStatus =
  | 'Compliant' // All mandatory checks passed
  | 'NonCompliantCritical' // At least one critical check failed
  | 'NonCompliantImportant' // At least one important check failed (no critical)
  | 'PendingChecks' // Some checks are still pending
  | 'NotChecked'; // No checks performed or all N/A without passes


@Entity()
export class Stage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column({ nullable: true })
  icon?: string; // Store icon name or path

  @Column({ type: 'date' })
  plannedStartDate: string;

  @Column({ type: 'date' })
  plannedEndDate: string;

  @Column({ type: 'date', nullable: true })
  actualStartDate?: string;

  @Column({ type: 'date', nullable: true })
  actualEndDate?: string;

  @Column({
    type: 'enum',
    enum: StageStatus,
    default: StageStatus.NOT_STARTED,
  })
  status: StageStatus;

  @Column({ nullable: true })
  delayReason?: string;

  @ManyToMany(() => User)
  @JoinTable()
  assignedUsers: User[];

  @Column({
    type: 'enum',
    enum: ['Compliant', 'NonCompliantCritical', 'NonCompliantImportant', 'PendingChecks', 'NotChecked'],
    nullable: true,
  })
  complianceStatus?: StageComplianceStatus;

  @Column({ nullable: true })
  complianceSummary?: string;

  @ManyToOne(() => Project, project => project.stages)
  project: Project;

  @Column()
  projectId: string;

  @OneToMany(() => Task, task => task.stage)
  tasks: Task[];

  @OneToMany(() => ComplianceChecklistItem, checklistItem => checklistItem.stage)
  complianceChecklistItems: ComplianceChecklistItem[];
}