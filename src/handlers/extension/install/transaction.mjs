import cleanupExtension from "../cleanup.mjs";
import createExtensionStagingRoot from "../staging.mjs";
import installStagedExtension from "./stage.mjs";
export default function installExtensionTransaction({ source, destination, root, name, fsImpl }) {
  let stagingRoot;
  let installedSuccessfully = false;
  let cleanupErrors;
  try {
    stagingRoot = createExtensionStagingRoot(root, fsImpl);
    installStagedExtension({ source, stagingRoot, destination, name, fsImpl });
    installedSuccessfully = true;
  } finally {
    cleanupErrors = cleanupExtension({ stagingRoot, installedSuccessfully, fsImpl });
  }
  return cleanupErrors;
}
