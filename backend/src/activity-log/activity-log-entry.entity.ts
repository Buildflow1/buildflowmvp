import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Project } from '../projects/project.entity';
import { ActivityActionType, RelatedItemType, UserRole } from '../../types'; // Adjust the path as needed

@Entity('activity_log_entries')
export class ActivityLogEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'timestamp with time zone', default: () => 'CURRENT_TIMESTAMP' })
  timestamp: Date;

  @Column()
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userName: string;

  @Column({
    type: 'enum',
    enum: UserRole,
  })
  userRole: UserRole;

  @Column({
    type: 'enum',
    enum: ActivityActionType,
  })
  actionType: ActivityActionType;

  @Column()
  description: string;

  @Column({ nullable: true })
  relatedItemId?: string;

  @Column({
    type: 'enum',
    enum: RelatedItemType,
    nullable: true,
  })
  relatedItemType?: RelatedItemType;

  @Column()
  projectId: string;

  @ManyToOne(() => Project)
  @JoinColumn({ name: 'projectId' })
  project: Project;
}