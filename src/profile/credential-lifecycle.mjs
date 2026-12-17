import removeExpiredProfile from "./expiry.mjs";

const EXPIRY_BUFFER_MS = 60_000;

function expiresSoon(credential, now) {
  return Boolean(credential?.expiresAt && credential.expiresAt <= now() + EXPIRY_BUFFER_MS);
}
export default async function resolveCredentialLifecycle({
  profileName,
  credential,
  homeDir,
  fsImpl,
  writeCredential,
  deleteCredential,
  refreshOAuth,
  now = Date.now,
  removeExpired = removeExpiredProfile,
}) {
  const expired = expiresSoon(credential, now);
  if (credential?.oauthAccessToken && expired && !credential.oauthRefreshToken) {
    await removeExpired(profileName, homeDir, fsImpl, deleteCredential);
    return null;
  }

  let activeCredential = credential;
  if (credential?.oauthRefreshToken && expired) {
    let refreshed;
    try {
      refreshed = await refreshOAuth({ refreshToken: credential.oauthRefreshToken });
    } catch {
      throw new Error("Could not refresh OAuth credentials. The saved profile remains available.");
    }
    activeCredential = {
      ...refreshed,
      oauthAccessToken: refreshed.accessToken,
      oauthRefreshToken: refreshed.refreshToken,
    };
    if (!(await writeCredential(profileName, { ...credential, ...activeCredential })))
      throw new Error("Could not save refreshed OAuth credentials. Sign in again.");
  }

  return { credential, activeCredential };
}
