import { jest } from "@jest/globals";
import outputAuthProfiles from "../../../../../src/handlers/auth/profile/view/output.mjs";

test("outputs profiles as JSON", () => {
  const toJsonOutput = jest.fn();
  outputAuthProfiles({
    data: { profiles: {}, active: null },
    resource: "auth",
    outputJson: true,
    toJsonOutput,
    printer: console,
  });
  expect(toJsonOutput).toHaveBeenCalledWith([
    { name: "environment", active: true, authMethod: "not configured" },
  ]);
});
