import { User } from "./entities/user.entity";

export class UsersRepository {
  private readonly users = new Map<string, User>();

  findByName(name: string): User | undefined {
    return this.users.get(name);
  }

  save(user: User): User {
    this.users.set(user.name, user);
    return user;
  }
}
