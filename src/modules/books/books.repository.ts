import { DomainError } from "../../common/errors/domain.error";
import { Book } from "./entities/book.entity";

export function titleKey(title: string): string {
  return title.trim().toLowerCase();
}

export class BooksRepository {
  private readonly books = new Map<string, Book>();

  findByTitle(title: string): Book | undefined {
    return this.books.get(titleKey(title));
  }

  getByTitleOrFail(title: string): Book {
    const book = this.findByTitle(title);
    if (book === undefined) {
      throw new DomainError(`Sorry, "${title}" is not registered.`);
    }

    return book;
  }

  save(book: Book): Book {
    this.books.set(titleKey(book.title), book);
    return book;
  }

  findAll(): Book[] {
    return [...this.books.values()];
  }

  findBorrowedBy(name: string): Book[] {
    return this.findAll().filter((book) => book.isBorrowedBy(name));
  }
}
