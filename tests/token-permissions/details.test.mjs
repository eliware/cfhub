import { jest } from "@jest/globals";
import tokenPermissionDetails from "../../src/token-permissions/details.mjs";

test("summarizes user token permissions", async () => {
  const fetchImpl = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ result: { policies: [{ permission_groups: [{ name: "DNS Read" }] }] } }),
  });
  await expect(
    tokenPermissionDetails({
      apiRoot: "https://example.test",
      tokenId: "id",
      token: "secret",
      fetchImpl,
    }),
  ).resolves.toEqual({
    permissions: ["DNS Read"],
    permissionsKnown: true,
    permissionSummary: { total: 1, read: 1, write: 0, other: 0 },
  });
  expect(fetchImpl).toHaveBeenCalledWith("https://example.test/user/tokens/id", {
    headers: { authorization: "Bearer secret" },
  });
});

test.each([false, true])("returns no details when the request fails: %s", async (throws) => {
  const fetchImpl = throws
    ? jest.fn().mockRejectedValue(Error("offline"))
    : jest.fn().mockResolvedValue({ ok: false });
  await expect(
    tokenPermissionDetails({
      apiRoot: "https://example.test",
      tokenId: "id",
      token: "secret",
      fetchImpl,
    }),
  ).resolves.toBeNull();
});
