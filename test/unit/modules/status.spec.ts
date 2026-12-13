import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { createLibrary, given } from "../../helpers/session";

describe("status", () => {
  test("shows borrowed books and waitlists", () => {
    const session = createLibrary();
    given(session, "login David", 'borrow "1984"', "logout");
    given(session, "login Emma", 'borrow "The Great Gatsby"', 'waitlist "1984"');

    assert.deepEqual(session.run("status"), [
      "Your borrowed books:",
      "1. The Great Gatsby",
      "Your wait lists:",
      "1. 1984 - position 1",
    ]);
  });
});
