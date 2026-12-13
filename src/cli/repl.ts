import { CommandRouter } from "./command-router";
import * as readline from "node:readline";

export class Repl {
  constructor(
    private readonly router: CommandRouter,
    private readonly input: NodeJS.ReadStream = process.stdin,
    private readonly output: NodeJS.WriteStream = process.stdout,
  ) {}

  start(): void {
    const interactive = Boolean(this.input.isTTY);
    const rl = readline.createInterface({
      input: this.input,
      output: interactive ? this.output : undefined,
      terminal: interactive,
    });

    rl.setPrompt("$ ");
    rl.on("line", (line) => {
      this.handleLine(line);
      if (interactive) rl.prompt();
    });
    rl.on("close", () => {
      if (interactive) this.output.write("\n");
    });

    if (interactive) rl.prompt();
  }

  private handleLine(line: string): void {
    try {
      const lines = this.router.dispatch(line);
      if (lines.length > 0) {
        this.output.write(`${lines.join("\n")}\n`);
      }
    } catch (error) {
      process.stderr.write(`Unexpected error: ${(error as Error).message}\n`);
    }
  }
}
