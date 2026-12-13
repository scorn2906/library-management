import { DomainError } from "../errors/domain.error";

export interface CommandContext {
  readonly currentUser: string | null;
}

export function requireUser(context: CommandContext): string {
  if (context.currentUser === null) {
    throw new DomainError("Unauthorized, please login");
  }

  return context.currentUser;
}
