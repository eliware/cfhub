export default async function readFromPreferredBackend(primary, fallback) {
  try {
    const value = await primary();
    if (value) return value;
  } catch {}
  return fallback();
}

export { default as writeToPreferredBackend } from "./backend/write.mjs";
export { default as deleteFromBackends } from "./backend/delete.mjs";
