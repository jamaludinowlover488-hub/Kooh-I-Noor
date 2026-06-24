import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Business } from './business.entity';
import { v4 as uuid } from 'uuid';

@Injectable()
export class BusinessesService {
  constructor(
    @InjectRepository(Business)
    private businessesRepository: Repository<Business>,
  ) {}

  async create(data: {
    businessName: string;
    ownerEmail: string;
  }): Promise<Business> {
    const business = this.businessesRepository.create({
      id: uuid(),
      businessName: data.businessName,
      ownerId: uuid(),
      email: data.ownerEmail,
      currency: 'IDR',
      country: 'Indonesia',
      timezone: 'Asia/Jakarta',
      subscriptionTier: 'free',
    });
    return this.businessesRepository.save(business);
  }

  async findById(id: string): Promise<Business> {
    const business = await this.businessesRepository.findOne({ where: { id } });
    if (!business) {
      throw new NotFoundException('Business not found');
    }
    return business;
  }

  async findByOwnerId(ownerId: string): Promise<Business[]> {
    return this.businessesRepository.find({ where: { ownerId } });
  }

  async update(id: string, data: Partial<Business>): Promise<Business> {
    await this.businessesRepository.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.businessesRepository.delete(id);
  }
}
