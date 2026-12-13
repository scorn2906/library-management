import { UsersRepository } from "./users.repository";
import { UsersService } from "./users.service";

export class UsersModule {
  readonly repository = new UsersRepository();
  readonly service = new UsersService(this.repository);
}
