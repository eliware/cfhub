import { jest } from "@jest/globals";
import rollbackProfileSave from "../../../src/handlers/auth/profile-rollback.mjs";

function context(overrides = {}) {
  return {
    data: { profiles: { work: { authMethod: "oauth" } }, active: "work" },
    name: "work",
    hadProfile: false,
    previousProfile: undefined,
    previousActive: undefined,
    previousCredential: undefined,
    writeCredentialImpl: jest.fn().mockResolvedValue(true),
    deleteCredentialImpl: jest.fn().mockResolvedValue(true),
    fail: jest.fn(),
    profileType: "OAuth",
    ...overrides,
  };
}

test("removes new credentials and restores the previous state", async () => {
  const input = context();
  await expect(rollbackProfileSave(input)).resolves.toBe(false);
  expect(input.deleteCredentialImpl).toHaveBeenCalledWith("work");
  expect(input.data).toEqual({ profiles: {}, active: undefined });
  expect(input.fail).toHaveBeenCalledWith(
    "Could not save the OAuth profile. The saved credentials were removed.",
  );
});

test("restores a previous credential and profile", async () => {
  const input = context({
    hadProfile: true,
    previousProfile: { authMethod: "api-token" },
    previousActive: "other",
    previousCredential: { apiToken: "old" },
    profileType: "API token",
  });
  await rollbackProfileSave(input);
  expect(input.writeCredentialImpl).toHaveBeenCalledWith("work", { apiToken: "old" });
  expect(input.data).toEqual({ profiles: { work: { authMethod: "api-token" } }, active: "other" });
  expect(input.fail).toHaveBeenCalledWith(
    "Could not save the API token profile. The previous credentials were restored.",
  );
});

test("reports credential rollback failures", async () => {
  const input = context({ deleteCredentialImpl: jest.fn().mockRejectedValue(new Error("locked")) });
  await rollbackProfileSave(input);
  expect(input.fail).toHaveBeenCalledWith(
    "Could not save the OAuth profile. The credentials may remain saved.",
  );
});
