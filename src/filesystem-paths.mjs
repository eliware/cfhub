export default function ensurePrivateDirectory(directory, fsImpl) {
  fsImpl.mkdirSync(directory, { recursive: true, mode: 0o700 });
}

export { default as parentDirectory } from "./filesystem-paths/parent.mjs";
