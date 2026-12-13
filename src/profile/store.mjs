import os from "node:os";
import configRoot from "../config.mjs";

const profilesPath = (homeDir = os.homedir()) => `${configRoot(homeDir)}/profiles.json`;

export default profilesPath;
export { default as readProfiles } from "./store/read.mjs";
export { default as writeProfiles } from "./store/write.mjs";
export { default as activeProfile } from "./store/active.mjs";
