import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { createSession } from "../../helpers/session";

describe("auth", () => {
  test("login as admin", () => {
    const session = createSession();

    assert.deepEqual(session.run("login admin"), [
      "Hello, admin!",
      "You have access to library management.",
    ]);
  });

  test("login as a regular user creates the account", () => {
    const session = createSession();

    assert.deepEqual(session.run("login David"), [
      "Hello, David!",
      "You don't have any books borrowed yet.",
    ]);
  });

  test("logout", () => {
    const session = createSession();
    session.run("login David");

    assert.deepEqual(session.run("logout"), ["Goodbye, David!"]);
    assert.deepEqual(session.run("list"), ["Please login first."]);
  });

  test("only admin can add books", () => {
    const session = createSession();
    session.run("login David");

    assert.match(session.run('add "1984"')[0], /only admin/);
  });
});
