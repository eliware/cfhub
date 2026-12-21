import { copyExtensionToStage } from "../staging.mjs";

export default function installStagedExtension({ source, stagingRoot, destination, name, fsImpl }) {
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
}
