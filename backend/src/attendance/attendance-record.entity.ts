import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity'; // Adjust the path as necessary

@Entity()
export class AttendanceRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column('date')
  date: string; // YYYY-MM-DD

  @Column({ type: 'time', nullable: true })
  checkInTime?: string;

  @Column({ type: 'time', nullable: true })
  checkOutTime?: string;

  @Column({ nullable: true })
  notes?: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  hoursWorked?: number;
}