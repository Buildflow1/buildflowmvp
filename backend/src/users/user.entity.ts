import { Entity, PrimaryColumn, Column, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { UserRole, WorkHistoryEntry } from '../types'; // Adjust the import path as needed
import { Project } from './project.entity';
import { Stage } from './stage.entity';
import { Task } from './task.entity';
import { ChatThread } from './chat-thread.entity';
import { AttendanceRecord } from './attendance-record.entity';
import { ProjectDocument } from './project-document.entity';
import { Expense } from './expense.entity';
import { SiteMedia } from './site-media.entity';
import { ProjectReport } from './project-report.entity';
import { Issue } from './issue.entity';
import { CalendarEvent } from './calendar-event.entity';
import { DeliveryRequest } from './delivery-request.entity';
import { Notification } from './notification.entity';
import { ActivityLogEntry } from './activity-log-entry.entity';
import { ChatMessage } from '../chat/chat-message.entity';
import { ComplianceChecklistItem } from './compliance-checklist-item.entity';

@Entity()
export class User {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column({
    type: 'varchar',
    length: 50,
    transformer: {
      from: (value: string) => value as UserRole,
      to: (value: UserRole) => value,
    },
  })
  role: UserRole;

  @Column({ nullable: true })
  specialization?: string;

  @Column({ nullable: true })
  contactPhoneNumber?: string;

  @Column({ nullable: true })
  availability?: 'זמין' | 'לא זמין' | 'בחופשה';

  @Column({ type: 'jsonb', nullable: true })
  workHistory?: WorkHistoryEntry[];

  @Column({ nullable: true })
  profilePictureUrl?: string;

  // Relationships (to be fully implemented as entities are created)

  @ManyToMany(() => Project, project => project.assignedUsers)
  assignedProjects?: Project[];

  @ManyToMany(() => Stage, stage => stage.assignedUsers)
  assignedStages?: Stage[];

  @OneToMany(() => Task, task => task.assignedToUser)
  assignedTasks?: Task[];

  @OneToMany(() => Task, task => task.createdBy)
  createdTasks?: Task[];

  @ManyToMany(() => ChatThread, chatThread => chatThread.participants)
  chatThreads?: ChatThread[];

  @OneToMany(() => ChatMessage, chatMessage => chatMessage.sender)
  sentMessages?: ChatMessage[];

  @OneToMany(() => AttendanceRecord, attendanceRecord => attendanceRecord.user)
  attendanceRecords?: AttendanceRecord[];

  @OneToMany(() => ProjectDocument, projectDocument => projectDocument.uploadedBy)
  uploadedDocuments?: ProjectDocument[];

  @OneToMany(() => Expense, expense => expense.paidBy)
  paidExpenses?: Expense[];

  @OneToMany(() => SiteMedia, siteMedia => siteMedia.uploadedBy)
  uploadedMedia?: SiteMedia[];

  @OneToMany(() => ProjectReport, projectReport => projectReport.generatedBy)
  generatedReports?: ProjectReport[];

  @OneToMany(() => Issue, issue => issue.reportedBy)
  reportedIssues?: Issue[];

  @OneToMany(() => Issue, issue => issue.assignedToUser)
  assignedIssues?: Issue[];

  @OneToMany(() => Issue, issue => issue.resolvedBy)
  resolvedIssues?: Issue[];

  @OneToMany(() => CalendarEvent, calendarEvent => calendarEvent.createdBy)
  createdCalendarEvents?: CalendarEvent[];

  @ManyToMany(() => CalendarEvent, calendarEvent => calendarEvent.participants)
  participatingCalendarEvents?: CalendarEvent[];

  @OneToMany(() => DeliveryRequest, deliveryRequest => deliveryRequest.createdBy)
  createdDeliveryRequests?: DeliveryRequest[];

  @OneToMany(() => Notification, notification => notification.user)
  notifications?: Notification[];

  @OneToMany(() => ActivityLogEntry, activityLogEntry => activityLogEntry.user)
  activityLogEntries?: ActivityLogEntry[];

  @OneToMany(() => ComplianceChecklistItem, complianceChecklistItem => complianceChecklistItem.checkedBy)
  performedComplianceChecks?: ComplianceChecklistItem[];

}