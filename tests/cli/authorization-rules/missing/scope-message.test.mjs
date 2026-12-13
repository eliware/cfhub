import missingScopeMessage from "../../../../src/cli/authorization-rules/missing/scope-message.mjs";

test("formats a missing scope message", () => {
  expect(missingScopeMessage(["zone.read"])).toContain("missing scope:");
});
