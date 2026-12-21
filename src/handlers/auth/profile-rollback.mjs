export default async function rollbackProfileSave({
  data,
  name,
  hadProfile,
  previousProfile,
  previousActive,
  previousCredential,
  writeCredentialImpl,
  deleteCredentialImpl,
  fail,
  profileType,
}) {
  let credentialsRestored = false;
  try {
    credentialsRestored = previousCredential
      ? Boolean(await writeCredentialImpl(name, previousCredential))
      : Boolean(await deleteCredentialImpl?.(name));
  } catch {}
  if (hadProfile) data.profiles[name] = previousProfile;
  else delete data.profiles[name];
  data.active = previousActive;
  const result = credentialsRestored
    ? previousCredential
      ? "The previous credentials were restored."
      : "The saved credentials were removed."
    : "The credentials may remain saved.";
  fail(`Could not save the ${profileType} profile. ${result}`);
  return false;
}
