import getAllPages from "../../src/pagination/all.mjs";

test("returns the first page when pagination is disabled", async () => {
  const first = { result: [{ id: "first" }] };
  await expect(getAllPages(() => {}, first)).resolves.toBe(first);
});
