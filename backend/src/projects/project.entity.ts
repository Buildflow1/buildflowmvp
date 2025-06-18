import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Stage } from '../stages/stage.entity';
// Assuming Stage entity is in a 'stages' directory
@Entity()
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  address: string;

  @Column({ nullable: true })
  currentStageId: string; // Storing foreign key directly for simplicity, can also use relation

  @OneToMany(() => Stage, stage => stage.project, { cascade: true })
  stages: Stage[];

  @Column('date')
  startDate: string;

  @Column('date')
  estimatedCompletionDate: string;
}