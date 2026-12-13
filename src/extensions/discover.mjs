import os from "node:os";
import * as fs from "node:fs";
import extensionRoot from "../extensions.mjs";
import readExtensionManifest from "./read-manifest.mjs";
export default function discoverExtensions(homeDir = os.homedir(), fsImpl = fs) {
  const root = extensionRoot(homeDir);
  if (typeof fsImpl.existsSync !== "function" || !fsImpl.existsSync(root)) return [];
  return fsImpl
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => {
      try {
        return [readExtensionManifest(root, entry.name, fsImpl)];
      } catch {
        return [];
      }
    });
}
