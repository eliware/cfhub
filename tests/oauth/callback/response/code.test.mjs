import { jest } from "@jest/globals";
import callbackCodeError from "../../../../src/oauth/callback/response/code.mjs";

test("reports a missing OAuth callback code", () => {
  const response = { writeHead: jest.fn(), end: jest.fn() };
  expect(callbackCodeError(response).message).toContain("did not return an authorization code");
  expect(response.writeHead).toHaveBeenCalledWith(400, expect.any(Object));
});
