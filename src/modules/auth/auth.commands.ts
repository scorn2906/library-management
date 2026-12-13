import { CommandHandler } from "../../common/interfaces/command-handler.interface";
import { Output } from "../../common/types/output.type";
import { StatusService } from "../status/status.service";
import { isAdmin } from "./auth.constants";
import { AuthService } from "./auth.service";

export class LoginCommand implements CommandHandler {
  readonly name = "login";
  readonly usage = "login [name]";
  readonly requiresAuth = false;
  readonly requiresArg = true;

  constructor(
    private readonly authService: AuthService,
    private readonly statusService: StatusService,
  ) {}

  execute(arg: string): Output {
    const { name, claimedBooks } = this.authService.login(arg);

    const header =
      claimedBooks.length > 0
        ? claimedBooks.map(
            (title) => `You got the book "${title}" from your waitlist`,
          )
        : [`Hello, ${name}!`];

    return [...header, ...this.summary(name)];
  }

  private summary(name: string): Output {
    if (!isAdmin(name)) {
      return this.statusService.render(name);
    }
    const adminLines = ["You have access to library management."];
    return this.statusService.hasActivity(name)
      ? [...adminLines, ...this.statusService.render(name)]
      : adminLines;
  }
}

export class LogoutCommand implements CommandHandler {
  readonly name = "logout";
  readonly usage = "logout";
  readonly requiresAuth = true;
  readonly requiresArg = false;

  constructor(private readonly authService: AuthService) {}

  execute(): Output {
    return [`Goodbye, ${this.authService.logout()}!`];
  }
}
