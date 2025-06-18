import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ChatThread } from './chat-thread.entity';
import { User } from '../users/user.entity';

@Entity()
export class ChatMessage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  threadId: string;

  @ManyToOne(() => ChatThread, thread => thread.messages)
  @JoinColumn({ name: 'threadId' })
  thread: ChatThread;

  @Column()
  senderId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'senderId' })
  sender: User;

  @Column()
  senderName: string;

  @Column()
  text: string;

  @Column({ type: 'timestamp with time zone' })
  timestamp: Date;

  @Column({ default: false })
  isRead: boolean;
}