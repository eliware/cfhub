import * as fs from "node:fs";
import configRoot from "../config.mjs";
import replaceJsonFile from "../atomic-json-file.mjs";
import ensurePrivateDirectory from "../filesystem-paths.mjs";

function settingsPath(homeDir) {
  return `${configRoot(homeDir)}/config.json`;
}

export default function writeSettings(settings, homeDir, fsImpl = fs) {
  const path = settingsPath(homeDir);
  ensurePrivateDirectory(configRoot(homeDir), fsImpl);
  replaceJsonFile(path, settings, fsImpl);
}
