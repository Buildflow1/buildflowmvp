import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToMany,
  JoinTable,
  ManyToOne,
} from 'typeorm';
import { ChatMessage } from './chat-message.entity';
import { User } from '../users/user.entity';
import { Project } from '../projects/project.entity';

@Entity('chat_threads')
export class ChatThread {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @ManyToMany(() => User)
  @JoinTable({
    name: 'chat_thread_participants',
    joinColumn: {
      name: 'chat_thread_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'user_id',
      referencedColumnName: 'id',
    },
  })
  participants: User[];

  @OneToMany(() => ChatMessage, (message) => message.thread)
  messages: ChatMessage[];

  @Column({ type: 'timestamp', nullable: true })
  lastMessageAt?: string;

  @Column({ type: 'boolean' })
  isGroupChat: boolean;

  @ManyToOne(() => Project, { nullable: true })
  projectInvolved?: Project;

  // unreadCount is likely a calculated field or managed client-side/via notifications
  // @Column({ type: 'int', default: 0 })
  // unreadCount?: number;
}