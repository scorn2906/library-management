import assert from "node:assert/strict";
import { beforeEach, describe, test } from "node:test";
import { createLibrary, given, Session } from "../../helpers/session";

describe("waitlist", () => {
  let session: Session;

  beforeEach(() => {
    session = createLibrary();
    given(session, "login David", 'borrow "1984"', "logout");
  });

  test("positions are assigned first in, first out", () => {
    session.run("login Emma");
    assert.deepEqual(session.run('waitlist "1984"'), [
      'You are added to the wait list of "1984", your position is 1.',
    ]);

    given(session, "logout", "login Fiona");
    assert.deepEqual(session.run('waitlist "1984"'), [
      'You are added to the wait list of "1984", your position is 2.',
    ]);
  });

  test("a returned book goes to the first user in line", () => {
    given(session, "login Emma", 'waitlist "1984"', "logout");
    given(session, "login David", 'return "1984"');

    assert.deepEqual(session.run("list"), ["1. The Great Gatsby (available)", "2. 1984 (borrowed)"]);
    session.run("logout");

    assert.deepEqual(session.run("login Emma"), [
      'You got the book "1984" from your waitlist',
      "Your borrowed books:",
      "1. 1984",
    ]);
  });

  test("the rest of the queue moves up", () => {
    given(session, "login Emma", 'waitlist "1984"', "logout");
    given(session, "login Fiona", 'waitlist "1984"', "logout");
    given(session, "login David", 'return "1984"', "logout");

    session.run("login Fiona");
    assert.deepEqual(session.run("status"), [
      "You don't have any books borrowed yet.",
      "Your wait lists:",
      "1. 1984 - position 1",
    ]);
  });
});
