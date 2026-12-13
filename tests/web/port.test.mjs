import { DEFAULT_WEB_PORT } from "../../src/web/port.mjs";

test("uses E-2040 as the default web port", () => {
  expect(DEFAULT_WEB_PORT).toBe(2040);
});
