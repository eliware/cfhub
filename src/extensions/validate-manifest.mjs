import isSafeExtensionName from "./path-policy/name.mjs";
import isSafeExtensionCommandPath from "./path-policy/command.mjs";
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
