import { jest } from "@jest/globals";
import writeOAuthFailurePage from "../../../../src/oauth/callback/response/failure.mjs";

test("writes a failure page with the OAuth content type", () => {
  const response = { writeHead: jest.fn(), end: jest.fn() };
  writeOAuthFailurePage(response, "failure page");
  expect(response.writeHead).toHaveBeenCalledWith(400, {
    "content-type": "text/html; charset=utf-8",
  });
  expect(response.end).toHaveBeenCalledWith("failure page");
});
