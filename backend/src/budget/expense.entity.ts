import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from '../projects/project.entity';
import { BudgetItem } from './budget-item.entity';
import { User } from '../users/user.entity';
import { DocumentCategory } from '../../types'; // Assuming types.ts is one level up

@Entity('expenses')
export class Expense {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  projectId: string;

  @ManyToOne(() => Project, project => project.expenses)
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @Column({ type: 'uuid', nullable: true })
  budgetItemId?: string;

  @ManyToOne(() => BudgetItem, budgetItem => budgetItem.expenses)
  @JoinColumn({ name: 'budgetItemId' })
  budgetItem?: BudgetItem;

  @Column()
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'date' })
  date: string;

  @Column({ nullable: true })
  supplierName?: string;

  @Column({ nullable: true })
  invoiceNumber?: string;

  @Column({ nullable: true })
  receiptUrl?: string;

  @Column({ type: 'varchar' })
  category: DocumentCategory | 'הוצאה כללית';

  @Column({ type: 'uuid', nullable: true })
  paidByUserId?: string;

  @ManyToOne(() => User, user => user.expenses)
  @JoinColumn({ name: 'paidByUserId' })
  paidBy?: User;
}