import rollbackProfileSave from "../profile-rollback.mjs";
export default async function saveOAuthProfile({
  data,
  name,
  opts,
  scopes,
  oauth,
  writeCredentialImpl,
  readCredentialImpl,
  deleteCredentialImpl,
  write,
  profileHome,
  profileFs,
  fail,
  env = process.env,
}) {
  const hadProfile = Object.hasOwn(data.profiles, name);
  const previousProfile = data.profiles[name];
  const previousActive = data.active;
  let previousCredential;
  if (hadProfile && readCredentialImpl) {
    try {
      previousCredential = await readCredentialImpl(name);
    } catch {
      fail("Could not read the saved profile credentials before login");
      return false;
    }
  }
  const stored = await writeCredentialImpl(name, {
    oauthAccessToken: oauth.accessToken,
    oauthRefreshToken: oauth.refreshToken,
    expiresIn: oauth.expiresIn,
    expiresAt: oauth.expiresAt,
  });
  if (!stored) {
    fail("Could not save OAuth credentials to the OS keychain or private credential file");
    return false;
  }
  try {
    data.profiles[name] = {
      authMethod: "oauth",
      scopes: oauth.scopes || scopes,
      accountId: opts?.["account-id"] || env.CLOUDFLARE_ACCOUNT_ID,
      zoneId: opts?.["zone-id"] || env.CLOUDFLARE_ZONE_ID,
    };
    data.active = name;
    write(data, profileHome, profileFs);
  } catch {
    return rollbackProfileSave({
      data,
      name,
      hadProfile,
      previousProfile,
      previousActive,
      previousCredential,
      writeCredentialImpl,
      deleteCredentialImpl,
      fail,
      profileType: "OAuth",
    });
  }
  return true;
}
