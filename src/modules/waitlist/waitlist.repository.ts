import { titleKey } from "../books/books.repository";

export class WaitlistRepository {
  private readonly queues = new Map<string, string[]>();

  findQueue(title: string): readonly string[] {
    return this.queues.get(titleKey(title)) ?? [];
  }

  enqueue(title: string, user: string): number {
    const key = titleKey(title);
    const queue = this.queues.get(key) ?? [];
    queue.push(user);
    this.queues.set(key, queue);
    return queue.length;
  }

  dequeue(title: string): string | undefined {
    return this.queues.get(titleKey(title))?.shift();
  }
}
