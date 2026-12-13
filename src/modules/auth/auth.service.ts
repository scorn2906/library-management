import { DomainError } from "../../common/errors/domain.error";
import { UsersService } from "../users/users.service";

export interface LoginResult {
  name: string;
  claimedBooks: string[];
}

export class AuthService {
  private currentUser: string | null = null;

  constructor(private readonly userService: UsersService) {}

  login(name: string): LoginResult {
    if (this.currentUser !== null) {
      throw new DomainError(
        this.currentUser === name
          ? "You already logged in"
          : `Please logout first`,
      );
    }

    const user = this.userService.find(name) ?? this.userService.create(name);

    this.currentUser = user.name;
    return { name: user.name, claimedBooks: user.takePendingClaims() };
  }

  logout(): string {
    if (this.currentUser === null) {
      throw new DomainError("Please login first");
    }
    const name = this.currentUser;
    this.currentUser = null;
    return name;
  }

  getCurrentUser(): string | null {
    return this.currentUser;
  }
}
