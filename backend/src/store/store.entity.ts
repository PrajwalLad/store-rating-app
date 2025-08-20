import { Ratings } from '../rating/rating.entity';
import { User } from '../user/user.entity';
import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Store {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 60 })
  name: string;

  @Column({ length: 400 })
  address: string;

  @ManyToOne(() => User)
  Owner: User;

  @OneToMany(() => Ratings, (rating) => rating.store)
  ratings: Ratings[];
}
