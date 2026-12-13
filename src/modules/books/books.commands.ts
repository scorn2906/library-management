import {
  CommandContext,
  requireUser,
} from "../../common/context/command-context";
import { CommandHandler } from "../../common/interfaces/command-handler.interface";
import { Output } from "../../common/types/output.type";
import { BooksService } from "./books.service";

export class AddBookCommand implements CommandHandler {
  readonly name = "add";
  readonly usage = "add [book_name]";
  readonly requiresAuth = true;
  readonly requiresArg = true;

  constructor(private readonly booksService: BooksService) {}

  execute(arg: string, context: CommandContext): Output {
    return this.booksService.add(requireUser(context), arg);
  }
}

export class ListBooksCommand implements CommandHandler {
  readonly name = "list";
  readonly usage = "list";
  readonly requiresAuth = true;
  readonly requiresArg = false;

  constructor(private readonly booksService: BooksService) {}

  execute(): Output {
    return this.booksService.list();
  }
}

export class BorrowBookCommand implements CommandHandler {
  readonly name = "borrow";
  readonly usage = "borrow [book_name]";
  readonly requiresAuth = true;
  readonly requiresArg = true;

  constructor(private readonly booksService: BooksService) {}

  execute(arg: string, context: CommandContext): Output {
    return this.booksService.borrow(requireUser(context), arg);
  }
}

export class ReturnBookCommand implements CommandHandler {
  readonly name = "return";
  readonly usage = "return [book_name]";
  readonly requiresAuth = true;
  readonly requiresArg = true;

  constructor(private readonly booksService: BooksService) {}

  execute(arg: string, context: CommandContext): Output {
    return this.booksService.returnBook(requireUser(context), arg);
  }
}
