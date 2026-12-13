export class User {
  private readonly pendingClaims: string[] = [];

  constructor(readonly name: string) {}

  addPendingClaim(title: string): void {
    this.pendingClaims.push(title);
  }

  takePendingClaims(): string[] {
    return this.pendingClaims.splice(0);
  }
}
