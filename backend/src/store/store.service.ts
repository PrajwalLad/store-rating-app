import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './store.entity';
import { Ratings } from '../rating/rating.entity';

@Injectable()
export class StoreService {
  constructor(
    @InjectRepository(Store) private readonly storesRepository: Repository<Store>,
    @InjectRepository(Ratings) private readonly ratingsRepository: Repository<Ratings>,
  ) {}

  async getOwnerDashboard(ownerId: number) {
    const store = await this.storesRepository.findOne({
      where: { Owner: { id: ownerId } },
      relations: ['Owner', 'ratings', 'ratings.user'],
    });

    if (!store) {
      throw new NotFoundException('No store found for this owner');
    }

    const avgRating =
      store.ratings.length > 0
        ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
        : null;

    
    const users = store.ratings.map((r) => ({
      id: r.user.id,
      name: r.user.name,
      email: r.user.email,
      rating: r.rating,
      ratingMessage: r.ratingMessage
    }));

    return {
      storeId: store.id,
      storeName: store.name,
      averageRating: avgRating,
      totalRatings: store.ratings.length,
      ratedUsers: users,
    };
  }
}
