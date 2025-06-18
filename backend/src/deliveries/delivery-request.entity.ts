import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';
import { ProjectDocument } from '../documents/project-document.entity';
import { DeliveryStatus } from '../../types'; // Assuming types.ts is in the root of the backend directory

@Entity('delivery_requests')
export class DeliveryRequest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  projectId: string;

  @ManyToOne(() => Project, project => project.deliveryRequests)
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @Column()
  materialName: string;

  @Column({ type: 'numeric' })
  quantity: number;

  @Column()
  unit: string;

  @Column()
  supplierNameOrId: string; // This could be a foreign key to a Supplier entity if needed later

  @Column({ type: 'date' })
  requestedDeliveryDate: string;

  @Column({ type: 'date', nullable: true })
  confirmedDeliveryDate?: string;

  @Column({ type: 'date', nullable: true })
  actualDeliveryDate?: string;

  @Column({ type: 'enum', enum: DeliveryStatus })
  status: DeliveryStatus;

  @Column({ nullable: true })
  notes?: string;

  @Column({ type: 'uuid' })
  createdByUseriD: string;

  @ManyToOne(() => User, user => user.createdDeliveryRequests)
  @JoinColumn({ name: 'createdByUseriD' })
  createdBy: User;

  @Column({ nullable: true })
  invoiceNumber?: string;

  @Column({ type: 'uuid', nullable: true })
  attachedDocumentId?: string;

  @ManyToOne(() => ProjectDocument, doc => doc.relatedDeliveryRequests)
  @JoinColumn({ name: 'attachedDocumentId' })
  attachedDocument?: ProjectDocument;
}