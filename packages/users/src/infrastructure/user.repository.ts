import { injectable } from 'tsyringe';
import { BaseMongooseRepository } from '@clawdschool/mongo-common';
import { User } from '../domain/user.entity';
import { IUserRepository } from '../domain/user.repository';
import { UserModel, UserDocument } from './user.schema';

@injectable()
export class MongoUserRepository extends BaseMongooseRepository<User> implements IUserRepository {
    constructor() {
        super(UserModel);
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.findOne({ email });
    }

    async findById(id: string): Promise<User | null> {
        return this.findOne({ _id: id });
    }

    async findAll(): Promise<User[]> {
        return this.find({});
    }
}
