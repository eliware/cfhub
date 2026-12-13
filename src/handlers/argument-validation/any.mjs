export default function requireAnyValue(values, message, fail) {
  if (!values.some(Boolean)) fail(message);
  return values.find(Boolean);
}
