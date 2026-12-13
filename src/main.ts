import { AppModule } from "./app.module";
import { Repl } from "./cli/repl";

function bootstrap(): void {
  const app = new AppModule();
  new Repl(app.router).start();
}

bootstrap();
