import {
  CommandContext,
  requireUser,
} from "../../common/context/command-context";
import { CommandHandler } from "../../common/interfaces/command-handler.interface";
import { Output } from "../../common/types/output.type";
import { WaitlistService } from "./waitlist.service";

export class JoinWaitlistCommand implements CommandHandler {
  readonly name = "waitlist";
  readonly usage = "waitlist [book_name]";
  readonly requiresAuth = true;
  readonly requiresArg = true;

  constructor(private readonly waitlistService: WaitlistService) {}

  execute(arg: string, context: CommandContext): Output {
    return this.waitlistService.join(requireUser(context), arg);
  }
}
