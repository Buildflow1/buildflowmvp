import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from '../projects/project.entity';

@Entity()
export class BudgetItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  projectId: string;

  @ManyToOne(() => Project, project => project.budgetItems)
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @Column()
  name: string;

  @Column({ nullable: true })
  description?: string;

  @Column()
  category: string;

  @Column('decimal', { precision: 10, scale: 2 })
  budgetedAmount: number;

  @Column({ nullable: true })
  contractorOrSupplierId?: string;

  // Note: If you have a separate Supplier/Contractor entity, you would add a ManyToOne relationship here.
  // For now, contractorOrSupplierId is just a string/ID.
}