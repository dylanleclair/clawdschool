import { injectable, inject } from 'tsyringe';
import { IUserRepository } from '../domain/user.repository';
import { User } from '../domain/user.entity';
import { TOKENS } from '../di.tokens';

@injectable()
export class UserService {
    constructor(
        @inject(TOKENS.UserRepository) private userRepository: IUserRepository
    ) { }

    async createUser(name: string, email: string): Promise<User> {
        const existing = await this.userRepository.findByEmail(email);
        if (existing) {
            throw new Error(`User with email ${email} already exists`);
        }
        return this.userRepository.create({ name, email });
    }

    async getAllUsers(): Promise<User[]> {
        return this.userRepository.findAll();
    }
}
