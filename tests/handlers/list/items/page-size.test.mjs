import { jest } from "@jest/globals";
import readListItems from "../../../../src/handlers/list/items/read.mjs";

test.each(["0", "501", "1.5", "many"])("rejects invalid page size %s", async (pageSize) => {
  await expect(
    readListItems({
      cf: { get: jest.fn() },
      accountId: "account",
      listId: "list",
      opts: { "per-page": pageSize },
      fail: (message) => {
        throw new Error(message);
      },
    }),
  ).rejects.toThrow("--per-page must be an integer from 1 to 500");
});

test("stops after invalid page size when the error handler returns", async () => {
  const fail = jest.fn();
  const get = jest.fn();
  await expect(
    readListItems({
      cf: { get },
      accountId: "account",
      listId: "list",
      opts: { "per-page": "501" },
      fail,
    }),
  ).resolves.toEqual([]);
  expect(fail).toHaveBeenCalledWith("--per-page must be an integer from 1 to 500");
  expect(get).not.toHaveBeenCalled();
});
