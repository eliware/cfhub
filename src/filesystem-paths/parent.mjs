import path from "node:path";

export default function parentDirectory(filePath) {
  return path.dirname(filePath);
}
