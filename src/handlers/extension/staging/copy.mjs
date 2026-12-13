import path from "node:path";

export default function copyExtensionToStage({ source, stagingRoot, name, fsImpl }) {
  const stagedDestination = path.join(stagingRoot, name);
  fsImpl.cpSync(source, stagedDestination, { recursive: true });
  return stagedDestination;
}
