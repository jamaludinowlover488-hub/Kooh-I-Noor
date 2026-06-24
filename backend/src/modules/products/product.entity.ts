import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, Unique } from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity('products')
@Index(['businessId'])
@Unique(['businessId', 'sku'])
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string = uuid();

  @Column('uuid')
  businessId: string;

  @Column('varchar', { length: 100 })
  sku: string;

  @Column('varchar', { length: 50, nullable: true })
  barcode: string;

  @Column('varchar', { length: 255 })
  name: string;

  @Column('text', { nullable: true })
  description: string;

  @Column('varchar', { length: 100, nullable: true })
  category: string;

  @Column('decimal', { precision: 15, scale: 2 })
  costPrice: number;

  @Column('decimal', { precision: 15, scale: 2 })
  retailPrice: number;

  @Column('decimal', { precision: 15, scale: 2, nullable: true })
  wholesalePrice: number;

  @Column('decimal', { precision: 5, scale: 2, default: 0 })
  taxPercentage: number;

  @Column('varchar', { length: 500, nullable: true })
  imageUrl: string;

  @Column('varchar', { length: 50, default: 'active' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
