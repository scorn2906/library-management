import { CommandContext } from "../common/context/command-context";
import { DomainError } from "../common/errors/domain.error";
import { CommandHandler } from "../common/interfaces/command-handler.interface";
import { Output } from "../common/types/output.type";
import { AuthService } from "../modules/auth/auth.service";
import { parseCommand } from "./command-parser";

export class CommandRouter {
  private readonly handlers = new Map<string, CommandHandler>();

  constructor(
    private readonly authService: AuthService,
    handlers: CommandHandler[],
  ) {
    for (const handler of handlers) {
      if (this.handlers.has(handler.name)) {
        throw new Error(`Duplicate command handler: ${handler.name}`);
      }

      this.handlers.set(handler.name, handler);
    }
  }

  dispatch(line: string): Output {
    const parsed = parseCommand(line);
    if (parsed === null) return [];

    const handler = this.handlers.get(parsed.command);
    if (handler === undefined) {
      const available = [...this.handlers.keys()].join(", ");
      return [
        `Unknown command "${parsed.command}", available commands: ${available}`,
      ];
    }

    const context: CommandContext = {
      currentUser: this.authService.getCurrentUser(),
    };
    if (handler.requiresAuth && context.currentUser === null) {
      return ["Please login first."];
    }
    if (handler.requiresArg !== (parsed.arg !== "")) {
      return [`Usage: ${handler.usage}`];
    }

    try {
      return handler.execute(parsed.arg, context);
    } catch (error) {
      if (error instanceof DomainError) {
        return [error.message];
      }
      throw error;
    }
  }
}
