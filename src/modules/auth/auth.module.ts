import { CommandHandler } from "../../common/interfaces/command-handler.interface";
import { StatusModule } from "../status/status.module";
import { UsersModule } from "../users/users.module";
import { LoginCommand, LogoutCommand } from "./auth.commands";
import { AuthService } from "./auth.service";

export class AuthModule {
  readonly service: AuthService;
  readonly commands: CommandHandler[];

  constructor(users: UsersModule, status: StatusModule) {
    this.service = new AuthService(users.service);
    this.commands = [
      new LoginCommand(this.service, status.service),
      new LogoutCommand(this.service),
    ];
  }
}
