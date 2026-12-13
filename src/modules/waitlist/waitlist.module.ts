import { CommandHandler } from "../../common/interfaces/command-handler.interface";
import { BooksRepository } from "../books/books.repository";
import { JoinWaitlistCommand } from "./waitlist.commands";
import { WaitlistRepository } from "./waitlist.repository";
import { WaitlistService } from "./waitlist.service";

export class WaitlistModule {
  readonly repository = new WaitlistRepository();
  readonly service: WaitlistService;
  readonly commands: CommandHandler[];

  constructor(booksRepository: BooksRepository) {
    this.service = new WaitlistService(booksRepository, this.repository);
    this.commands = [new JoinWaitlistCommand(this.service)];
  }
}
