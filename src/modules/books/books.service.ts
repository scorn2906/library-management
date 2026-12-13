import { DomainError } from "../../common/errors/domain.error";
import { Output } from "../../common/types/output.type";
import { numbered } from "../../common/utils/format.utils";
import { isAdmin } from "../auth/auth.constants";
import { UsersService } from "../users/users.service";
import { WaitlistService } from "../waitlist/waitlist.service";
import { BooksRepository } from "./books.repository";
import { Book } from "./entities/book.entity";

export class BooksService {
  constructor(
    private readonly booksRepository: BooksRepository,
    private readonly waitlistService: WaitlistService,
    private readonly usersService: UsersService,
  ) {}

  add(user: string, title: string): Output {
    if (!isAdmin(user)) {
      throw new DomainError("Sorry, only admin can add books");
    }

    const existing = this.booksRepository.findByTitle(title);

    if (existing !== undefined) {
      throw new DomainError(
        `Sorry, "${existing.title}" is already registered.`,
      );
    }

    this.booksRepository.save(new Book(title));
    return [`Book "${title}" has been added to the library.`];
  }

  list(): Output {
    const books = this.booksRepository.findAll();
    if (books.length === 0) {
      return ["No books are registered"];
    }
    return numbered(
      books.map(
        (book) =>
          `${book.title} (${book.isAvailable() ? "available" : "borrowed"})`,
      ),
    );
  }

  borrow(user: string, title: string): Output {
    const book = this.booksRepository.getByTitleOrFail(title);
    if (book.isBorrowedBy(user)) {
      throw new DomainError(`You already borrowed "${book.title}".`);
    }
    if (!book.isAvailable()) {
      throw new DomainError(
        `Sorry, "${book.title}" is currently not available.`,
      );
    }

    book.borrowedBy = user;
    return [`You borrowed "${book.title}".`];
  }

  returnBook(user: string, title: string): Output {
    const book = this.booksRepository.getByTitleOrFail(title);
    if (!book.isBorrowedBy(user)) {
      throw new DomainError(`Sorry, you didn't borrow "${book.title}"`);
    }

    const next = this.waitlistService.dequeue(book.title);
    book.borrowedBy = next ?? null;
    if (next !== undefined) {
      this.usersService.addPendingClaim(next, book.title);
    }
    return [`You returned "${book.title}".`];
  }
}
