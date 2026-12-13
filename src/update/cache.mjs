import configRoot from "../config.mjs";

export default function updateCachePath(homeDir) {
  return `${configRoot(homeDir)}/update-check.json`;
}
export { default as readUpdateCache } from "./cache/read.mjs";
