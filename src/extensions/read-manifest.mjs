import path from "node:path";
import * as fs from "node:fs";
import validateExtensionManifest from "./validate-manifest.mjs";
function manifestPath(root, name) {
  return path.join(root, name, "cf-extension.json");
}
export default function readExtensionManifest(root, name, fsImpl = fs) {
  const manifest = JSON.parse(fsImpl.readFileSync(manifestPath(root, name), "utf8"));
  if (!validateExtensionManifest(manifest, name))
    throw new Error(`Invalid cfhub extension manifest: ${name}`);
  return manifest;
}
