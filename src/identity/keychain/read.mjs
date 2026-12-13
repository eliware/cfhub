const SERVICE = "cfhub";

export default async function readKeychainCredential(profile, loadKeychainImpl) {
  const store = await loadKeychainImpl();
  if (!store) return null;
  const value = await store.getPassword(SERVICE, profile);
  return value ? JSON.parse(value) : null;
}
