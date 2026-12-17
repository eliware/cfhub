export default function isSafeExtensionName(name) {
  return typeof name === "string" && ![".", ".."].includes(name) && !/[\\/]/.test(name);
}
