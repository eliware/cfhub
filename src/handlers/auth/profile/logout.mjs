export default async function logoutAuthProfile({
  name,
  data,
  readCredentialImpl,
  revokeOAuthImpl,
  deleteCredentialImpl,
  write,
  profileHome,
  profileFs,
  printer,
  fail,
}) {
  if (!name || !data.profiles[name]) {
    fail(`Unknown profile: ${name || "(none)"}`);
    return;
  }
  let credential;
  try {
    credential = await readCredentialImpl(name);
  } catch {
    printer.error("Could not read saved credentials. The local profile will be removed.");
  }
  const next = { ...data, profiles: { ...data.profiles } };
  delete next.profiles[name];
  if (next.active === name) next.active = Object.keys(next.profiles)[0] || null;
  write(next, profileHome, profileFs);
  let credentialDeleted = true;
  try {
    const deleted = await deleteCredentialImpl(name);
    credentialDeleted = deleted;
  } catch {
    credentialDeleted = false;
  }
  if (!credentialDeleted) {
    write(data, profileHome, profileFs);
    fail("Could not remove saved credentials. The profile remains saved.");
    return;
  }

  try {
    const isOAuthProfile = data.profiles[name].authMethod === "oauth";
    const token = isOAuthProfile
      ? credential?.oauthRefreshToken || credential?.oauthAccessToken
      : undefined;
    if (token && !(await revokeOAuthImpl({ token })))
      printer.error(
        "Cloudflare did not confirm OAuth token revocation. The local profile was removed.",
      );
  } catch {
    printer.error("Cloudflare could not revoke the OAuth token. The local profile was removed.");
  }
  data.profiles = next.profiles;
  data.active = next.active;
  return printer.log(`Removed profile ${name}`);
}
