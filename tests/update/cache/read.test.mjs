import readUpdateCache from "../../../src/update/cache/read.mjs";

test("returns an empty update cache for missing files", () => {
  expect(readUpdateCache("/missing", { existsSync: () => false })).toEqual({});
});
