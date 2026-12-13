import { Output } from "../../common/types/output.type";
import { numbered } from "../../common/utils/format.utils";
import { BooksRepository } from "../books/books.repository";
import { WaitlistService } from "../waitlist/waitlist.service";

export class StatusService {
  constructor(
    private readonly booksRepository: BooksRepository,
    private readonly waitlistService: WaitlistService,
  ) {}

  render(user: string): Output {
    const borrowed = this.booksRepository
      .findBorrowedBy(user)
      .map((book) => book.title);
    const lines: Output =
      borrowed.length > 0
        ? ["Your borrowed books:", ...numbered(borrowed)]
        : ["You don't have any books borrowed yet."];

    const waitlists = this.waitlistService.positionsIndex(user);
    if (waitlists.length > 0) {
      lines.push(
        "Your wait lists:",
        ...numbered(
          waitlists.map(
            ({ title, position }) => `${title} - position ${position}`,
          ),
        ),
      );
    }
    return lines;
  }

  hasActivity(user: string): boolean {
    return (
      this.booksRepository.findBorrowedBy(user).length > 0 ||
      this.waitlistService.positionsIndex(user).length > 0
    );
  }
}
