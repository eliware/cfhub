import missingApiPermissionMessage from "../../../../src/cli/authorization-rules/missing/api-permission-message.mjs";

test("formats a missing API permission message", () => {
  expect(missingApiPermissionMessage(["DNS Write"])).toContain("missing permission:");
});
