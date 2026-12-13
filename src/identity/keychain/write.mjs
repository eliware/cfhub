const SERVICE = "cfhub";

export default async function writeKeychainCredential(profile, value, loadKeychainImpl) {
  const store = await loadKeychainImpl();
  if (!store) return false;
  await store.setPassword(SERVICE, profile, JSON.stringify(value));
  return true;
}
