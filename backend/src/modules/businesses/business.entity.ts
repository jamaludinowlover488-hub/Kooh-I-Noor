import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity('businesses')
@Index(['ownerId'])
export class Business {
  @PrimaryGeneratedColumn('uuid')
  id: string = uuid();

  @Column('uuid')
  ownerId: string;

  @Column('varchar', { length: 255 })
  businessName: string;

  @Column('varchar', { length: 50, nullable: true })
  taxId: string;

  @Column('varchar', { length: 20, nullable: true })
  phone: string;

  @Column('varchar', { length: 255, nullable: true })
  email: string;

  @Column('text', { nullable: true })
  address: string;

  @Column('varchar', { length: 100, nullable: true })
  city: string;

  @Column('varchar', { length: 100, nullable: true })
  province: string;

  @Column('varchar', { length: 10, nullable: true })
  postalCode: string;

  @Column('varchar', { length: 50, default: 'Indonesia' })
  country: string;

  @Column('varchar', { length: 3, default: 'IDR' })
  currency: string;

  @Column('varchar', { length: 50, default: 'Asia/Jakarta' })
  timezone: string;

  @Column('varchar', { length: 500, nullable: true })
  logoUrl: string;

  @Column('jsonb', { default: '{}' })
  settings: Record<string, any>;

  @Column('varchar', { length: 50, default: 'free' })
  subscriptionTier: string;

  @Column('date', { nullable: true })
  subscriptionUntil: Date;

  @Column('boolean', { default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
