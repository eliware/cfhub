import defaultPromptAccountId from "../../../../src/handlers/auth/prompts/account-id.mjs";

test("returns the account prompt result", () => {
  expect(defaultPromptAccountId).toEqual(expect.any(Function));
});
