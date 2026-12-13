import { jest } from "@jest/globals";
import writeOAuthTokenFailure from "../../../../src/oauth/callback/token-response/failure.mjs";

test("writes an OAuth failure response", () => {
  const response = { writeHead: jest.fn(), end: jest.fn() };
  writeOAuthTokenFailure(response);
  expect(response.writeHead).toHaveBeenCalledWith(400, {
    "content-type": "text/html; charset=utf-8",
  });
  expect(response.end).toHaveBeenCalledWith(expect.stringContaining("authorization failed"));
});
