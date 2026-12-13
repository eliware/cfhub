import * as fs from "node:fs";
import configRoot from "../config.mjs";
import replaceJsonFile from "../atomic-json-file.mjs";
import ensurePrivateDirectory from "../filesystem-paths.mjs";

export default function writeAliases(aliases, homeDir, fsImpl = fs) {
  const path = `${configRoot(homeDir)}/aliases.json`;
  ensurePrivateDirectory(configRoot(homeDir), fsImpl);
  replaceJsonFile(path, aliases, fsImpl);
}
