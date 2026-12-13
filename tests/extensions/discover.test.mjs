import discover from "../../src/extensions/discover.mjs";
test("returns no extensions when the folder is absent", () =>
  expect(discover("home", { existsSync: () => false })).toEqual([]));
