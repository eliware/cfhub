export default async function writeToPreferredBackend(primary, fallback) {
  try {
    if (await primary()) return true;
  } catch {}
  return fallback();
}
