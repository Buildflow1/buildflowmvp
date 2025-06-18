import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { Project } from '../projects/project.entity';
import { NotificationType, RelatedItemType } from '../../types';

@Entity()
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  user: User;

  @Column()
  userId: string;

  @ManyToOne(() => Project, { eager: true, nullable: true })
  project?: Project;

  @Column({ nullable: true })
  projectId?: string;

  @Column({
    type: 'enum',
    enum: NotificationType,
  })
  type: NotificationType;

  @Column()
  message: string;

  @Column({ nullable: true })
  relatedItemId?: string;

  @Column({
    type: 'enum',
    enum: RelatedItemType,
    nullable: true,
  })
  relatedItemType?: RelatedItemType;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  timestamp: string;

  @Column({ default: false })
  isRead: boolean;
}