import configRoot from "../config.mjs";

export default function settingsPath(homeDir) {
  return `${configRoot(homeDir)}/config.json`;
}
