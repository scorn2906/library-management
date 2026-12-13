import {
  CommandContext,
  requireUser,
} from "../../common/context/command-context";
import { CommandHandler } from "../../common/interfaces/command-handler.interface";
import { Output } from "../../common/types/output.type";
import { StatusService } from "./status.service";

export class StatusCommand implements CommandHandler {
  readonly name = "status";
  readonly usage = "status";
  readonly requiresAuth = true;
  readonly requiresArg = false;

  constructor(private readonly statusService: StatusService) {}

  execute(_arg: string, context: CommandContext): Output {
    return this.statusService.render(requireUser(context));
  }
}
