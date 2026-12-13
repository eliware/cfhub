import os from "node:os";
import * as fs from "node:fs";
import replaceJsonFile from "../../atomic-json-file.mjs";
import ensurePrivateDirectory, { parentDirectory } from "../../filesystem-paths.mjs";
import profilesPath from "../store.mjs";

export default function writeProfiles(data, homeDir = os.homedir(), fsImpl = fs) {
  const path = profilesPath(homeDir);
  ensurePrivateDirectory(parentDirectory(path), fsImpl);
  replaceJsonFile(path, data, fsImpl);
}
