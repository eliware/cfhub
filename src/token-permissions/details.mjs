import permissionNames, { summarizePermissions } from "../permission-summary.mjs";

export default async function tokenPermissionDetails({ apiRoot, tokenId, token, fetchImpl }) {
  try {
    const response = await fetchImpl(`${apiRoot}/user/tokens/${tokenId}`, {
      headers: { authorization: `Bearer ${token}` },
    });
    if (!response.ok) return null;
    const permissions = permissionNames(await response.json());
    return {
      permissions,
      permissionsKnown: true,
      permissionSummary: summarizePermissions(permissions),
    };
  } catch {
    return null;
  }
}
