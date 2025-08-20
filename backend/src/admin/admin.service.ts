import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { User, UserRole } from '../user/user.entity';
import { Store } from '../store/store.entity';
import { Ratings } from '../rating/rating.entity';
import { CreateUserDto } from '../auth/dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Store)
    private readonly storesRepository: Repository<Store>,
    @InjectRepository(Ratings)
    private readonly ratingsRepository: Repository<Ratings>,
  ) {}

  async createUser(dto: CreateUserDto) {
    const existing = await this.usersRepository.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = this.usersRepository.create({
      ...dto,
      password: hashedPassword,
    });

		const savedUser = await this.usersRepository.save(user);

    const { password, ...result } = savedUser;

    return result;
  }

  async createStore(body: { name: string; address: string; ownerId: number }) {
		const owner = await this.usersRepository.findOne({ where: { id: body.ownerId, role: UserRole.OWNER } });
		if (!owner) throw new BadRequestException('Owner not found or not valid');

		const store = this.storesRepository.create({
			name: body.name,
			address: body.address,
			Owner: owner,
		});

		await this.storesRepository.save(store);

		return {
			"message": "Store has been created",
			storeId: store.id,
			storeOwner: store.Owner.email
		}
	}

  async getDashboard() {
    const usersCount = await this.usersRepository.count();
    const storesCount = await this.storesRepository.count();
    const ratingsCount = await this.ratingsRepository.count();
    return { usersCount, storesCount, ratingsCount };
  }

  async getUsers(filters: { name?: string; email?: string; address?: string; role?: string }) {
    const where: any = {};
    if (filters.name) where.name = ILike(`%${filters.name}%`);
    if (filters.email) where.email = ILike(`%${filters.email}%`);
    if (filters.address) where.address = ILike(`%${filters.address}%`);
    if (filters.role) where.role = filters.role as UserRole;

    const users = await this.usersRepository.find({
      where,
      relations: ['ratings', 'stores.ratings'],
    });

    return users.map((u) => {
      if (u.role === UserRole.OWNER) {
        const storesWithAvg = u.stores.map((s) => {
          const avg =
            s.ratings.length > 0
              ? s.ratings.reduce((sum, r) => sum + r.rating, 0) / s.ratings.length
              : null;
          return {
            id: s.id,
            name: s.name,
            avgRating: avg,
          };
        });

        return {
          id: u.id,
          name: u.name,
          email: u.email,
          address: u.address,
          role: u.role,
          stores: storesWithAvg,
        };
      }

      return {
        id: u.id,
        name: u.name,
        email: u.email,
        address: u.address,
        role: u.role,
      };
    });
  }
}