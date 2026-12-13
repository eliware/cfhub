const SERVICE = "cfhub";

export default async function deleteKeychainCredential(profile, loadKeychainImpl) {
  const store = await loadKeychainImpl();
  return store ? store.deletePassword(SERVICE, profile) : false;
}
