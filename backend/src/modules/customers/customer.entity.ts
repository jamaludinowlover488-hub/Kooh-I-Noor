import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity('customers')
@Index(['businessId'])
@Index(['email'])
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id: string = uuid();

  @Column('uuid')
  businessId: string;

  @Column('varchar', { length: 20 })
  customerType: string;

  @Column('varchar', { length: 255 })
  name: string;

  @Column('varchar', { length: 255, nullable: true })
  email: string;

  @Column('varchar', { length: 20, nullable: true })
  phone: string;

  @Column('varchar', { length: 50, nullable: true })
  taxId: string;

  @Column('text', { nullable: true })
  address: string;

  @Column('varchar', { length: 100, nullable: true })
  city: string;

  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  creditLimit: number;

  @Column('int', { default: 0 })
  loyaltyPoints: number;

  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  totalSpent: number;

  @Column('text', { array: true, default: [] })
  tags: string[];

  @Column('text', { nullable: true })
  notes: string;

  @Column('boolean', { default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
