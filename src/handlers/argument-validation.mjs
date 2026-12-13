export default function requireValue(value, message, fail) {
  if (!value || (typeof value === "string" && !value.trim())) fail(message);
  return value;
}

export { default as requireAnyValue } from "./argument-validation/any.mjs";
