import rollbackProfileSave from "../profile-rollback.mjs";
import saveTokenProfile from "./profile-save.mjs";
export default async function persistApiTokenLogin({
  data,
  name,
  credential,
  opts,
  tokenInfo,
  detectedAccountToken,
  accountId,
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
  const stored = await writeCredentialImpl(name, credential);
  if (!stored) {
    fail("Could not save the API token to the OS keychain or private credential file");
    return false;
  }
  try {
    saveTokenProfile({
      data,
      name,
      opts,
      tokenInfo,
      detectedAccountToken,
      accountId,
      write,
      profileHome,
      profileFs,
      env,
    });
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
      profileType: "API token",
    });
  }
  return true;
}
