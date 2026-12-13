import activeProfile from "../../../src/profile/store/active.mjs";

test("returns no active profile when storage is absent", () => {
  expect(activeProfile({}, "test-home", { existsSync: () => false })).toBeNull();
});
