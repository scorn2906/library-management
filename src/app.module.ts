import { CommandRouter } from "./cli/command-router";
import { AuthModule } from "./modules/auth/auth.module";
import { BooksModule } from "./modules/books/books.module";
import { BooksRepository } from "./modules/books/books.repository";
import { StatusModule } from "./modules/status/status.module";
import { UsersModule } from "./modules/users/users.module";
import { WaitlistModule } from "./modules/waitlist/waitlist.module";

export class AppModule {
  readonly router: CommandRouter;

  constructor() {
    const booksRepository = new BooksRepository();
    const users = new UsersModule();
    const waitlist = new WaitlistModule(booksRepository);
    const status = new StatusModule(booksRepository, waitlist);
    const auth = new AuthModule(users, status);

    const books = new BooksModule(booksRepository, users, waitlist);

    this.router = new CommandRouter(auth.service, [
      ...auth.commands,
      ...books.commands,
      ...waitlist.commands,
      ...status.commands,
    ]);
  }
}
