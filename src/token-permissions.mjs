const API_ROOT = "https://api.cloudflare.com/client/v4";
import { summarizePermissions } from "./permission-summary.mjs";
import tokenPermissionDetails from "./token-permissions/details.mjs";
export default async function inspectApiToken({ token, accountId, fetchImpl = fetch } = {}) {
  const accountToken = token?.startsWith("cfat_");
  if (accountToken && accountId && !/^[A-Za-z0-9_-]+$/.test(accountId))
    throw new Error("Account ID contains invalid path characters");
  const verifyPath =
    accountToken && accountId ? `/accounts/${accountId}/tokens/verify` : "/user/tokens/verify";
  const verifyResponse = await fetchImpl(`${API_ROOT}${verifyPath}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  const verifyBody = await verifyResponse.json();
  if (!verifyResponse.ok || verifyBody?.result?.status !== "active")
    throw Object.assign(new Error("API token is not active"), {
      status: verifyResponse.status,
      body: verifyBody,
    });
  const result = {
    verified: true,
    tokenId: verifyBody.result.id,
    status: verifyBody.result.status,
    expiresOn: verifyBody.result.expires_on,
    permissionsKnown: false,
    permissions: [],
  };
  if (!accountToken && result.tokenId) {
    const details = await tokenPermissionDetails({
      apiRoot: API_ROOT,
      tokenId: result.tokenId,
      token,
      fetchImpl,
    });
    if (details) Object.assign(result, details);
  }
  if (!result.permissionSummary)
    result.permissionSummary = summarizePermissions(result.permissions);
  return result;
}
