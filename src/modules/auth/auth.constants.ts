export const ADMIN_USERNAME = "admin";

export function isAdmin(name: string): boolean {
  return name === ADMIN_USERNAME;
}
