export function numbered(items: string[]): string[] {
  return items.map((item, index) => `${index + 1}. ${item}`);
}
