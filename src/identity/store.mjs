import os from "node:os";
import * as fs from "node:fs";
import readFromPreferredBackend from "./backend.mjs";
import readCredentialFile from "./files.mjs";
import loadKeychain, { readKeychainCredential } from "./keychain.mjs";
export { credentialsPath } from "./files.mjs";

export default async function readCredential(
  profile,
  load = loadKeychain,
  fsImpl = fs,
  homeDir = os.homedir(),
) {
  return readFromPreferredBackend(
    () => readKeychainCredential(profile, load),
    () => readCredentialFile(profile, fsImpl, homeDir),
  );
}

export { default as writeCredential } from "./store/write.mjs";
export { default as deleteCredential } from "./store/delete.mjs";
