import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Store } from '../store/store.entity';
import { Ratings } from '../rating/rating.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(Store) private readonly storesRepository: Repository<Store>,
    @InjectRepository(Ratings) private readonly ratingsRepository: Repository<Ratings>,
  ) {}

  async getStores(filters: { name?: string; address?: string }) {
    const qb = this.storesRepository
      .createQueryBuilder('store')
      .innerJoinAndSelect('store.Owner', 'owner')
      .leftJoinAndSelect('store.ratings', 'rating');

    if (filters.name) {
      qb.andWhere('store.name ILIKE :name', { name: `%${filters.name}%` });
    }

    if (filters.address) {
      qb.andWhere('store.address ILIKE :address', { address: `%${filters.address}%` });
    }

    const stores = await qb.getMany();


    return stores.map((s) => {
      const avgRating =
        s.ratings.length > 0
          ? s.ratings.reduce((sum, r) => sum + r.rating, 0) / s.ratings.length
          : null;

      return {
        id: s.id,
        name: s.name,
        address: s.address,
        owner: s.Owner
        ? {
            id: s.Owner.id,
            name: s.Owner.name,
            email: s.Owner.email,
          }
        : null,
        averageRating: avgRating,
        totalRatings: s.ratings.length
      };
    });
  }

  async getStoreById(id: number) {
    const store = await this.storesRepository.findOne({
      where: { id: +id },
      relations: ['Owner', 'ratings'],
    });

    if (!store) throw new NotFoundException('Store not found');

    const avgRating = store.ratings.length > 0
      ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
      : null;

    return {
      id: store.id,
      name: store.name,
      address: store.address,
      averageRating: avgRating,
      totalRatings: store.ratings.length,
    };
  }

  async submitRating(userId: number, storeId: number, rating: number, ratingMessage?: string) {
    if (rating < 1 || rating > 5) {
      throw new BadRequestException('Rating must be between 1 and 5');
    }

    const existing = await this.ratingsRepository.findOne({
      where: { user: { id: userId }, store: { id: storeId } },
      relations: ['user', 'store'],
    });

    if (existing) {
      throw new BadRequestException('You have already rated this store. Use update instead.');
    }

    const newRating = this.ratingsRepository.create({
      rating,
      user: { id: userId },
      store: { id: storeId },
			ratingMessage: ratingMessage || ''
    });

    return await this.ratingsRepository.save(newRating);
  }

  async getUserRating(userId: number, storeId: number) {
    return this.ratingsRepository.findOne({
      where: { user: { id: userId }, store: { id: storeId } },
    });
  }

  async updateRating(userId: number, storeId: number, rating: number, newMessage?: string) {
    if (rating < 1 || rating > 5) {
      throw new BadRequestException('Rating must be between 1 and 5');
    }

    const existing = await this.ratingsRepository.findOne({
      where: { user: { id: userId }, store: { id: storeId } },
      relations: ['user', 'store'],
    });

    if (!existing) {
      throw new NotFoundException('No existing rating found for this store');
    }

    existing.rating = rating;
		existing.ratingMessage = newMessage || '';
    return await this.ratingsRepository.save(existing);
  }
}
