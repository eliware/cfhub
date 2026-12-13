import deleteFromBackends from "../../../src/identity/backend/delete.mjs";

test("deletes from both backends", async () => {
  await expect(
    deleteFromBackends(
      () => true,
      () => true,
    ),
  ).resolves.toBe(true);
});
