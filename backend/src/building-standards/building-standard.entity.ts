import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { StandardCategory } from '../types'; // Assuming types.ts is in the parent directory

@Entity()
export class BuildingStandard {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: StandardCategory,
  })
  category: StandardCategory;

  @Column({ nullable: true })
  reference?: string;

  @Column()
  description: string;

  @Column({ nullable: true })
  linkToSource?: string;

  @Column({ nullable: true })
  version?: string;

  @Column({ type: 'timestamp with time zone', nullable: true })
  lastReviewed?: string;
}