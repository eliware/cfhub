export default async function deleteFromBackends(primary, fallback) {
  let primaryDeleted = false;
  let primaryFailed = false;
  try {
    primaryDeleted = await primary();
  } catch {
    primaryFailed = true;
  }
  const fallbackDeleted = await fallback();
  return !primaryFailed && (fallbackDeleted || primaryDeleted);
}
