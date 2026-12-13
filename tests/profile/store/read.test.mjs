import readProfiles from "../../../src/profile/store/read.mjs";

test("returns empty profile state when storage is absent", () => {
  expect(readProfiles("test-home", { existsSync: () => false })).toEqual({
    active: null,
    profiles: {},
  });
});
