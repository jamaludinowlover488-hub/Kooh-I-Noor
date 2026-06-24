import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, Unique } from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity('inventory')
@Index(['businessId'])
@Index(['productId'])
@Unique(['businessId', 'productId', 'warehouse'])
export class Inventory {
  @PrimaryGeneratedColumn('uuid')
  id: string = uuid();

  @Column('uuid')
  businessId: string;

  @Column('uuid')
  productId: string;

  @Column('varchar', { length: 100, default: 'main' })
  warehouse: string;

  @Column('int', { default: 0 })
  quantityOnHand: number;

  @Column('int', { default: 0 })
  quantityReserved: number;

  @Column('int', { default: 10 })
  reorderPoint: number;

  @Column('int', { nullable: true })
  maxStock: number;

  @Column('date', { nullable: true })
  lastRestockDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
