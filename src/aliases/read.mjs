import * as fs from "node:fs";
import configRoot from "../config.mjs";

export default function readAliases(homeDir, fsImpl = fs) {
  const path = `${configRoot(homeDir)}/aliases.json`;
  if (typeof fsImpl.existsSync !== "function" || !fsImpl.existsSync(path)) return {};
  try {
    return JSON.parse(fsImpl.readFileSync(path, "utf8"));
  } catch (error) {
    if (error instanceof SyntaxError) return {};
    throw error;
  }
}
