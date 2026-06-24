import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity('users')
@Index(['email'])
@Index(['businessId'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string = uuid();

  @Column('uuid')
  businessId: string;

  @Column('varchar', { length: 255, unique: true })
  email: string;

  @Column('varchar', { length: 255 })
  passwordHash: string;

  @Column('varchar', { length: 255 })
  fullName: string;

  @Column('varchar', { length: 50, default: 'staff' })
  role: string;

  @Column('boolean', { default: false })
  twoFactorEnabled: boolean;

  @Column('varchar', { length: 255, nullable: true })
  twoFactorSecret: string;

  @Column('timestamp', { nullable: true })
  lastLogin: Date;

  @Column('boolean', { default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
