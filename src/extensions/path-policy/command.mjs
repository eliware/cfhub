import path from "node:path";

export default function isSafeExtensionCommandPath(commandPath) {
  if (typeof commandPath !== "string" || !commandPath.trim() || path.isAbsolute(commandPath))
    return false;
  return !commandPath.replaceAll("\\", "/").split("/").includes("..");
}
