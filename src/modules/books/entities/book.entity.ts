export class Book {
  borrowedBy: string | null = null;

  constructor(readonly title: string) {}

  isAvailable(): boolean {
    return this.borrowedBy === null;
  }

  isBorrowedBy(name: string): boolean {
    return this.borrowedBy === name;
  }
}
