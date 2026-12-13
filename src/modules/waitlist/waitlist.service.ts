import { DomainError } from "../../common/errors/domain.error";
import { Output } from "../../common/types/output.type";
import { BooksRepository } from "../books/books.repository";
import { WaitlistRepository } from "./waitlist.repository";

export interface WaitlistPosition {
  title: string;
  position: number;
}

export class WaitlistService {
  constructor(
    private readonly booksRepository: BooksRepository,
    private readonly waitlistRepository: WaitlistRepository,
  ) {}

  join(user: string, title: string): Output {
    const book = this.booksRepository.getByTitleOrFail(title);
    if (book.isBorrowedBy(user)) {
      throw new DomainError(`You already borrowed "${book.title}".`);
    }
    if (book.isAvailable()) {
      throw new DomainError(
        `"${book.title}" is available, you can borrow it directly.`,
      );
    }
    const current = this.positionIndex(user, book.title);
    if (current !== null) {
      throw new DomainError(
        `You are already on the wait list of "${book.title}", your position is ${current}.`,
      );
    }

    const position = this.waitlistRepository.enqueue(book.title, user);
    return [
      `You are added to the wait list of "${book.title}", your position is ${position}.`,
    ];
  }

  dequeue(title: string): string | undefined {
    return this.waitlistRepository.dequeue(title);
  }

  positionIndex(user: string, title: string): number | null {
    const index = this.waitlistRepository.findQueue(title).indexOf(user);
    return index === -1 ? null : index + 1;
  }

  positionsIndex(user: string): WaitlistPosition[] {
    const positions: WaitlistPosition[] = [];
    for (const book of this.booksRepository.findAll()) {
      const position = this.positionIndex(user, book.title);
      if (position !== null) {
        positions.push({ title: book.title, position });
      }
    }
    return positions;
  }
}
