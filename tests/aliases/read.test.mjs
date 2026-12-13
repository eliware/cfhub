import { jest } from "@jest/globals";
import readAliases from "../../src/aliases/read.mjs";

test("reads aliases from the configured file", () => {
  const fsImpl = {
    existsSync: jest.fn(() => true),
    readFileSync: jest.fn(() => '{"zones":"zone list"}'),
  };
  expect(readAliases("test-home", fsImpl)).toEqual({ zones: "zone list" });
});
