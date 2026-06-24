import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity('invoices')
@Index(['businessId'])
@Index(['status'])
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string = uuid();

  @Column('uuid')
  businessId: string;

  @Column('uuid', { nullable: true })
  salesOrderId: string;

  @Column('varchar', { length: 50, unique: true })
  invoiceNumber: string;

  @Column('date')
  invoiceDate: Date;

  @Column('date')
  dueDate: Date;

  @Column('varchar', { length: 255 })
  customerName: string;

  @Column('text', { nullable: true })
  customerAddress: string;

  @Column('varchar', { length: 50, nullable: true })
  customerTaxId: string;

  @Column('decimal', { precision: 15, scale: 2 })
  subtotal: number;

  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  taxAmount: number;

  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  discountAmount: number;

  @Column('decimal', { precision: 15, scale: 2 })
  totalAmount: number;

  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  paidAmount: number;

  @Column('varchar', { length: 50, default: 'draft' })
  status: string;

  @Column('varchar', { length: 50, nullable: true })
  paymentTerms: string;

  @Column('text', { nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
