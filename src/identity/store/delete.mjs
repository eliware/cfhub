import os from "node:os";
import * as fs from "node:fs";
import deleteFromBackends from "../backend/delete.mjs";
import deleteCredentialFile from "../files/delete.mjs";
import loadKeychain from "../keychain.mjs";
import deleteKeychainCredential from "../keychain/delete.mjs";

export default async function deleteCredential(
  profile,
  load = loadKeychain,
  fsImpl = fs,
  homeDir = os.homedir(),
) {
  return deleteFromBackends(
    () => deleteKeychainCredential(profile, load),
    () => deleteCredentialFile(profile, fsImpl, homeDir),
  );
}
