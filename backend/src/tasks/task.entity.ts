import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Project } from '../projects/project.entity';
import { Stage } from '../projects/stage.entity';
import { User } from '../users/user.entity';
import { TaskStatus, TaskPriority } from '../types'; // Assuming types.ts is in the parent directory or adjust path

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'uuid', nullable: true })
  assignedToUserId?: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'assignedToUserId' })
  assignedToUser?: User;

  @Column({ type: 'uuid' })
  createdByUserId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'createdByUserId' })
  createdByUser: User;

  @Column({ type: 'uuid' })
  projectId: string;

  @ManyToOne(() => Project, project => project.tasks) // Assuming a tasks relationship in Project entity
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @Column({ type: 'uuid', nullable: true })
  stageId?: string;

  @ManyToOne(() => Stage, stage => stage.tasks) // Assuming a tasks relationship in Stage entity
  @JoinColumn({ name: 'stageId' })
  stage?: Stage;

  @Column({ type: 'date', nullable: true })
  plannedStartDate?: string;

  @Column({ type: 'date', nullable: true })
  dueDate?: string;

  @Column({ type: 'int', nullable: true })
  durationDays?: number;

  @Column({ type: 'varchar', length: 50 })
  status: TaskStatus;

  @Column({ type: 'varchar', length: 20 })
  priority: TaskPriority;

  @Column({ type: 'jsonb', nullable: true })
  dependencies?: string[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: string;

  @Column({ type: 'timestamp', nullable: true })
  updatedAt?: string;

  @Column({ type: 'date', nullable: true })
  actualStartDate?: string;

  @Column({ type: 'date', nullable: true })
  actualEndDate?: string;
}