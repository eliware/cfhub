import * as fs from "node:fs";
import settingsPath from "./settings/path.mjs";
export default function readSettings(homeDir, fsImpl = fs) {
  const path = settingsPath(homeDir);
  if (typeof fsImpl.existsSync !== "function" || !fsImpl.existsSync(path)) return {};
  try {
    return JSON.parse(fsImpl.readFileSync(path, "utf8"));
  } catch (error) {
    if (error instanceof SyntaxError) return {};
    throw error;
  }
}
export { default as writeSettings } from "./settings/write.mjs";
