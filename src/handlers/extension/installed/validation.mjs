import readExtensionManifest from "../manifest-reader.mjs";
import hasExtensionCommandFiles from "../source/command-files.mjs";

export default function validateInstalledExtension({ destination, name, fsImpl, fail }) {
  const installed = readExtensionManifest(destination, fsImpl, fail);
  if (!installed) return false;
  if (
    installed.name !== name ||
    !hasExtensionCommandFiles(destination, installed.commands, fsImpl)
  ) {
    fail("Invalid installed cfhub extension");
    return false;
  }
  return true;
}
