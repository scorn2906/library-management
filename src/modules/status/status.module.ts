import { CommandHandler } from "../../common/interfaces/command-handler.interface";
import { BooksRepository } from "../books/books.repository";
import { WaitlistModule } from "../waitlist/waitlist.module";
import { StatusCommand } from "./status.commands";
import { StatusService } from "./status.service";

export class StatusModule {
  readonly service: StatusService;
  readonly commands: CommandHandler[];

  constructor(booksRepository: BooksRepository, waitlist: WaitlistModule) {
    this.service = new StatusService(booksRepository, waitlist.service);
    this.commands = [new StatusCommand(this.service)];
  }
}
