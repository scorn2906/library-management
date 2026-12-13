import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { createLibrary, createSession, given } from "../../helpers/session";

describe("books", () => {
  test("admin adds a book and it shows in the list", () => {
    const session = createSession();
    session.run("login admin");

    assert.deepEqual(session.run("list"), ["No books are registered"]);
    assert.deepEqual(session.run('add "1984"'), ['Book "1984" has been added to the library.']);
    assert.deepEqual(session.run("list"), ["1. 1984 (available)"]);
  });

  test("borrow and return", () => {
    const session = createLibrary();
    session.run("login David");

    assert.deepEqual(session.run('borrow "1984"'), ['You borrowed "1984".']);
    assert.deepEqual(session.run("list"), ["1. The Great Gatsby (available)", "2. 1984 (borrowed)"]);

    assert.deepEqual(session.run('return "1984"'), ['You returned "1984".']);
    assert.deepEqual(session.run("list"), ["1. The Great Gatsby (available)", "2. 1984 (available)"]);
  });

  test("cannot borrow an unregistered or unavailable book", () => {
    const session = createLibrary();
    given(session, "login David", 'borrow "1984"', "logout", "login Emma");

    assert.deepEqual(session.run('borrow "1985"'), ['Sorry, "1985" is not registered.']);
    assert.deepEqual(session.run('borrow "1984"'), ['Sorry, "1984" is currently not available.']);
  });

  test("cannot return a book borrowed by someone else", () => {
    const session = createLibrary();
    given(session, "login David", 'borrow "1984"', "logout", "login Emma");

    assert.deepEqual(session.run('return "1984"'), ['Sorry, you didn\'t borrow "1984"']);
  });
});
