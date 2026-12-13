import path from "node:path";
function isSafeExtensionName(name) {
  return typeof name === "string" && ![".", ".."].includes(name) && !/[\\/]/.test(name);
}
function isSafeExtensionCommandPath(commandPath) {
  if (typeof commandPath !== "string" || !commandPath.trim() || path.isAbsolute(commandPath))
    return false;
  return !commandPath.replaceAll("\\", "/").split("/").includes("..");
}
export default function validateExtensionManifest(manifest, name) {
  return Boolean(
    manifest?.name &&
    isSafeExtensionName(manifest.name) &&
    (!name || manifest.name === name) &&
    manifest.version &&
    manifest.commands &&
    typeof manifest.commands === "object" &&
    !Array.isArray(manifest.commands) &&
    Object.values(manifest.commands).every(isSafeExtensionCommandPath),
  );
}
