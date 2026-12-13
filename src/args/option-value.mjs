export default function readOptionValue(next) {
  if (next && !next.startsWith("--")) return { value: next, consumesNext: true };
  return { value: true, consumesNext: false };
}

export { default as normalizeOptionValue } from "./option-value/normalize.mjs";
