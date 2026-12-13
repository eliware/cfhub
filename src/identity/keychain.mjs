export default async function loadKeychain(importImpl = (name) => import(name)) {
  try {
    return (await importImpl("keytar")).default;
  } catch {
    return null;
  }
}

export { default as readKeychainCredential } from "./keychain/read.mjs";
export { default as writeKeychainCredential } from "./keychain/write.mjs";
export { default as deleteKeychainCredential } from "./keychain/delete.mjs";
