export default function normalizeOptionValue(key, value) {
  if (key === "dry-run" || key === "force") {
    if (value === "true" || value === "false") return value === "true";
    throw new Error(`Invalid --${key} value. Use true or false.`);
  }
  return value;
}
