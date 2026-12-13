export default function normalizeOptionValue(key, value) {
  if (key === "dry-run" && (value === "true" || value === "false")) return value === "true";
  return value;
}
