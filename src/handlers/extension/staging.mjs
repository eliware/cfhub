import path from "node:path";

export default function createExtensionStagingRoot(root, fsImpl) {
  return fsImpl.mkdtempSync(path.join(root, ".cfhub-extension-stage-"));
}

export { default as copyExtensionToStage } from "./staging/copy.mjs";
