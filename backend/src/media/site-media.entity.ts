import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';
import { Task } from '../tasks/task.entity';
import { Issue } from '../issues/issue.entity';
import { ComplianceChecklistItem } from '../compliance/compliance-checklist-item.entity';

@Entity('site_media')
export class SiteMedia {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'project_id' })
  projectId: string;

  @ManyToOne(() => Project)
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({ name: 'uploaded_by_user_id' })
  uploadedByUserId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'uploaded_by_user_id' })
  uploadedByUser: User;

  @Column({ type: 'timestamp' })
  uploadDate: Date;

  @Column()
  fileUrl: string;

  @Column()
  fileName: string;

  @Column()
  fileType: 'image' | 'video';

  @Column()
  mimeType: string;

  @Column({ nullable: true })
  caption?: string;

  @Column({ name: 'location_description', nullable: true })
  locationDescription?: string;

  @Column({ type: 'timestamp', nullable: true })
  timestamp?: Date;

  @Column({ name: 'related_task_id', nullable: true })
  relatedTaskId?: string;

  @ManyToOne(() => Task, { nullable: true })
  @JoinColumn({ name: 'related_task_id' })
  relatedTask?: Task;

  @Column({ name: 'related_issue_id', nullable: true })
  relatedIssueId?: string;

  @ManyToOne(() => Issue, { nullable: true })
  @JoinColumn({ name: 'related_issue_id' })
  relatedIssue?: Issue;

  @Column({ name: 'related_checklist_item_id', nullable: true })
  relatedChecklistItemId?: string;

  @ManyToOne(() => ComplianceChecklistItem, { nullable: true })
  @JoinColumn({ name: 'related_checklist_item_id' })
  relatedChecklistItem?: ComplianceChecklistItem;
}