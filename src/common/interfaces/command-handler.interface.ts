import { CommandContext } from "../context/command-context";
import { Output } from "../types/output.type";

export interface CommandHandler {
  readonly name: string;
  readonly usage: string;
  readonly requiresAuth: boolean;
  readonly requiresArg: boolean;

  execute(arg: string, context: CommandContext): Output;
}
