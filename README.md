# Library Management CLI

A command line application that simulates a small library. Users can log in, borrow and return books, join a waitlist for books that are currently borrowed, and check their status. The `admin` user can add books.

Written in TypeScript and running on Node.js, with no runtime dependencies.

## Running

```bash
./start.sh
```

The script installs the dev dependencies, compiles the TypeScript sources and starts the CLI. All data is kept in memory, so every run starts with an empty library and no users.

Without the script:

```bash
npm install
npm run build
npm start
```

Requires Node.js 21 or later.

## Commands

| Command | Description |
| --- | --- |
| `login [name]` | Log in. A new account is created if the name does not exist yet. |
| `add [book_name]` | Add a book to the library. Admin only. |
| `list` | List all books with their status. |
| `borrow [book_name]` | Borrow an available book. |
| `return [book_name]` | Return a borrowed book. If someone is waiting for it, it goes to the first user in the waitlist. |
| `waitlist [book_name]` | Join the waitlist of a book borrowed by someone else. |
| `status` | Show your borrowed books and waitlist positions. |
| `logout` | Log out. |

Book titles can be written with or without quotes: `borrow "The Great Gatsby"` and `borrow The Great Gatsby` are the same.

## Tests

```bash
npm test
```

The tests use the Node.js built-in test runner (`node:test`), so no test framework needs to be installed. They cover login for admin and regular users, adding, borrowing and returning books, the waitlist order and hand-over, and the status output.

## Project structure

```
src/
  main.ts                 entry point
  app.module.ts           creates the modules and connects them
  cli/
    repl.ts               reads input and prints output
    command-parser.ts     splits a line into command and argument
    command-router.ts     finds the command, checks login and arguments, handles errors
  common/                 shared types, the DomainError class and helpers
  modules/
    auth/                 login, logout and the current session
    users/                user accounts
    books/                adding, listing, borrowing and returning books
    waitlist/             waitlist queues per book
    status/               the status overview
test/
  helpers/                helper to start a fresh app in each test
  unit/modules/           tests per module
```

Each module follows the same layout: a repository that holds the data, a service with the business rules, and command classes that connect a CLI command to the service.

## Design decisions

**Modular structure.** The code is split into feature modules in a style similar to NestJS, but without the framework. NestJS would add a lot of dependencies for a small CLI, and its logger writes to stdout, which would break the expected output. The modules are created and wired by hand in `app.module.ts`.

**Commands as handlers.** Every command implements the same `CommandHandler` interface. The router checks the common rules (unknown command, login required, missing argument) in one place, so a new command only needs a new handler class.

**Errors.** Business rule violations, such as borrowing a book that is not registered, throw a `DomainError`. The router turns it into the message shown to the user. Any other error is treated as a bug and printed to stderr without stopping the session.

**In-memory state.** All data lives in `Map` objects inside the repositories. Nothing is written to disk, which keeps every run of `start.sh` isolated as the specification requires.

**Single source of truth.** Who holds a book is only stored on the book itself (`borrowedBy`). A user's borrowed books are found by looking through the books, so the two can never disagree. Waitlist positions are not stored either: they are the index in the queue plus one, so they move up automatically when someone leaves the queue.

**Waitlist hand-over.** When a book with a waitlist is returned, it does not go back to the shelf. It is assigned to the first user in the queue straight away, and a notice is kept on that user's account. The notice is shown on their next login, instead of the usual greeting, and then cleared.

**Output.** Services return the output as an array of lines and never print anything themselves. Only `repl.ts` writes to the terminal, which keeps the services easy to test. The `$ ` prompt is shown only in an interactive terminal, so piped input produces exactly the expected output.

## Assumptions

The specification leaves a few cases open. They are handled as follows:

- The admin account is the user named `admin`.
- Book titles are matched without regard to case, so `add "1984"` twice, or `add "the great gatsby"` after `add "The Great Gatsby"`, is rejected as a duplicate. The title is displayed as it was first added.
- Logging in while another user is still logged in is rejected. The current user has to log out first.
- Joining the waitlist of a book that is available is rejected, since it can be borrowed directly. Joining the same waitlist twice, or the waitlist of a book you already hold, is also rejected.
- The admin can borrow books like any other user.
