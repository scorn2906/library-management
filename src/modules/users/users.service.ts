import { User } from "./entities/user.entity";
import { UsersRepository } from "./users.repository";

export class UsersService {
  constructor(private readonly userRepository: UsersRepository) {}

  find(name: string): User | null {
    return this.userRepository.findByName(name) ?? null;
  }

  create(name: string): User {
    return this.userRepository.save(new User(name));
  }

  addPendingClaim(name: string, title: string): void {
    this.getOrFail(name).addPendingClaim(title);
  }

  private getOrFail(name: string): User {
    const user = this.userRepository.findByName(name);
    if (user === undefined) {
      throw new Error(`User "${name}" does not exist`);
    }

    return user;
  }
}
