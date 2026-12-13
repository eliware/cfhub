import os from "node:os";
import * as fs from "node:fs";
import profilesPath from "../store.mjs";

export default function readProfiles(homeDir = os.homedir(), fsImpl = fs) {
  const path = profilesPath(homeDir);
  if (typeof fsImpl.existsSync !== "function" || !fsImpl.existsSync(path))
    return { active: null, profiles: {} };
  return JSON.parse(fsImpl.readFileSync(path, "utf8"));
}
