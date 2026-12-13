import { AppModule } from "../../src/app.module";

export interface Session {
  run(line: string): string[];
}

export function createSession(): Session {
  const app = new AppModule();
  return { run: (line) => app.router.dispatch(line) };
}

export function given(session: Session, ...lines: string[]): void {
  for (const line of lines) {
    session.run(line);
  }
}

export function createLibrary(): Session {
  const session = createSession();
  given(session, "login admin", 'add "The Great Gatsby"', 'add "1984"', "logout");
  return session;
}
