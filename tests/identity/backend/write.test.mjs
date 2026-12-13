import writeToPreferredBackend from "../../../src/identity/backend/write.mjs";

test("uses the fallback when the preferred backend is unavailable", async () => {
  await expect(
    writeToPreferredBackend(
      () => false,
      () => true,
    ),
  ).resolves.toBe(true);
});
