import 'reflect-metadata';
import { DependencyContainer } from 'tsyringe';
import { TOKENS } from './di.tokens';
import { MongoUserRepository } from './infrastructure/user.repository';
import { UserService } from './providers/user.service';

export * from './domain/user.entity';
export * from './domain/user.repository';
export * from './providers/user.service';
export * from './di.tokens';

export function registerUsersModule(container: DependencyContainer) {
    container.register(TOKENS.UserRepository, { useClass: MongoUserRepository });
    container.register(UserService, { useClass: UserService });
}
