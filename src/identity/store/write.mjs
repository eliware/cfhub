import os from "node:os";
import * as fs from "node:fs";
import writeToPreferredBackend from "../backend/write.mjs";
import writeCredentialFile from "../files/write.mjs";
import loadKeychain from "../keychain.mjs";
import writeKeychainCredential from "../keychain/write.mjs";

export default async function writeCredential(
  profile,
  value,
  load = loadKeychain,
  fsImpl = fs,
  homeDir = os.homedir(),
) {
  return writeToPreferredBackend(
    () => writeKeychainCredential(profile, value, load),
    () => writeCredentialFile(profile, value, fsImpl, homeDir),
  );
}
