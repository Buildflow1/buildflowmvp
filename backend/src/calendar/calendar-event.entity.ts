import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';
import { EventType } from '../types'; // Assuming types.ts is in the parent directory

@Entity()
export class CalendarEvent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  projectId: string;

  @ManyToOne(() => Project, project => project.calendarEvents)
  project: Project;

  @Column()
  title: string;

  @Column({ nullable: true })
  description?: string;

  @Column()
  startTime: string; // Consider using timestamp with time zone

  @Column()
  endTime: string; // Consider using timestamp with time zone

  @Column({ nullable: true })
  location?: string;

  @Column({ type: 'enum', enum: EventType })
  eventType: EventType;

  @ManyToMany(() => User, user => user.calendarEvents)
  @JoinTable({
    name: 'calendar_event_participants',
    joinColumn: { name: 'calendarEventId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'userId', referencedColumnName: 'id' },
  })
  participants: User[];

  @Column()
  createdByUserId: string;

  @ManyToOne(() => User, user => user.createdCalendarEvents)
  createdBy: User;

  @Column({ default: false })
  isAllDay: boolean;

  @Column({ nullable: true })
  externalId?: string;

  @Column({ nullable: true })
  source?: 'Google' | 'Outlook' | 'Internal';
}