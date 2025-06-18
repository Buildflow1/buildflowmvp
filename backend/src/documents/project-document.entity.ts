import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { Project } from '../projects/project.entity';
import { Signature } from './signature.entity'; // Assuming Signature is a separate entity

export enum DocumentCategory {
  PLANS = 'תוכניות',
  CONTRACTS = 'חוזים',
  PERMITS = 'רישויים',
  CERTIFICATES = 'תעודות',
  INVOICES = 'חשבונות',
  STANDARDS_APPROVALS = 'תקנים ואישורים',
  OTHER = 'אחר',
}

@Entity('project_documents')
export class ProjectDocument {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description?: string;

  @ManyToOne(() => User)
  uploadedBy: User;

  @Column()
  uploadedByUserId: string;

  @Column('timestamp with time zone')
  uploadDate: Date;

  @Column({ nullable: true })
  fileUrl?: string;

  @Column({ nullable: true })
  fileName?: string;

  @Column({ nullable: true })
  fileSize?: number;

  @Column({
    type: 'enum',
    enum: DocumentCategory,
  })
  category: DocumentCategory;

  @OneToMany(() => Signature, signature => signature.document, { cascade: true })
  requiredSignatures: Signature[];

  @Column()
  status: 'טיוטה' | 'ממתין לחתימות' | 'חתום חלקית' | 'חתום במלואו' | 'נדחה';

  @Column({ nullable: true })
  version?: string;

  @ManyToOne(() => Project, project => project.documents)
  project: Project;

  @Column()
  projectId: string;
}