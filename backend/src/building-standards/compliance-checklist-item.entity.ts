import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Stage } from '../projects/stage.entity';
import { BuildingStandard } from '../building-standards/building-standard.entity';
import { User } from '../users/user.entity';
import {
  ChecklistItemStatus,
  ComplianceCheckSeverity,
} from '../../types'; // Assuming types.ts is in the root or one level up

@Entity('compliance_checklist_items')
export class ComplianceChecklistItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', nullable: true })
  standardId: string | null;

  @ManyToOne(
    () => BuildingStandard,
    (buildingStandard) => buildingStandard.checklistItems,
    { nullable: true }
  )
  @JoinColumn({ name: 'standardId' })
  standard: BuildingStandard;

  @Column({ nullable: true })
  customStandardName: string;

  @Column({ type: 'uuid' })
  stageId: string;

  @ManyToOne(() => Stage, (stage) => stage.complianceChecklistItems)
  @JoinColumn({ name: 'stageId' })
  stage: Stage;

  @Column()
  category: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: ChecklistItemStatus,
  })
  status: ChecklistItemStatus;

  @Column({
    type: 'enum',
    enum: ComplianceCheckSeverity,
    nullable: true,
  })
  severity: ComplianceCheckSeverity | null;

  @Column({ nullable: true })
  notes: string;

  @Column({ type: 'jsonb', nullable: true })
  evidencePhotoUrls: string[] | null;

  @Column({ type: 'jsonb', nullable: true })
  photoCaptions: { [photoUrl: string]: string } | null;

  @Column({ type: 'uuid', nullable: true })
  checkedByUserId: string | null;

  @ManyToOne(() => User, (user) => user.checkedComplianceItems, {
    nullable: true,
  })
  @JoinColumn({ name: 'checkedByUserId' })
  checkedBy: User;

  @Column({ type: 'timestamp with time zone', nullable: true })
  checkedAt: Date | null;

  @Column({ nullable: true })
  correctiveActionPlan: string;

  @Column({ type: 'timestamp with time zone', nullable: true })
  resolvedAt: Date | null;

  @Column({ type: 'int' })
  order: number;

  @Column({ type: 'boolean', default: false })
  isMandatoryForCompletion: boolean;
}