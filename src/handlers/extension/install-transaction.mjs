import cleanupExtension from "./cleanup.mjs";
import createExtensionStagingRoot, { copyExtensionToStage } from "./staging.mjs";
export default function installExtensionTransaction({ source, destination, root, name, fsImpl }) {
  let stagingRoot;
  let installedSuccessfully = false;
  let cleanupErrors;
  try {
    stagingRoot = createExtensionStagingRoot(root, fsImpl);
    const stagedDestination = copyExtensionToStage({ source, stagingRoot, name, fsImpl });
    fsImpl.mkdirSync(destination, { mode: 0o700 });
    try {
      fsImpl.cpSync(stagedDestination, destination, {
        recursive: true,
        force: false,
        errorOnExist: true,
      });
    } catch (error) {
      fsImpl.rmSync(destination, { recursive: true, force: true });
      throw error;
    }
    installedSuccessfully = true;
  } finally {
    cleanupErrors = cleanupExtension({ stagingRoot, installedSuccessfully, fsImpl });
  }
  return cleanupErrors;
}
