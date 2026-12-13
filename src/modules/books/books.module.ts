import { CommandHandler } from "../../common/interfaces/command-handler.interface";
import { UsersModule } from "../users/users.module";
import { WaitlistModule } from "../waitlist/waitlist.module";
import {
  AddBookCommand,
  BorrowBookCommand,
  ListBooksCommand,
  ReturnBookCommand,
} from "./books.commands";
import { BooksRepository } from "./books.repository";
import { BooksService } from "./books.service";

export class BooksModule {
  readonly service: BooksService;
  readonly commands: CommandHandler[];

  constructor(
    booksRepository: BooksRepository,
    users: UsersModule,
    waitlist: WaitlistModule,
  ) {
    this.service = new BooksService(
      booksRepository,
      waitlist.service,
      users.service,
    );
    this.commands = [
      new AddBookCommand(this.service),
      new ListBooksCommand(this.service),
      new BorrowBookCommand(this.service),
      new ReturnBookCommand(this.service),
    ];
  }
}
