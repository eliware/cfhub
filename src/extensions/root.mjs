import os from "node:os";
import configRoot from "../config.mjs";
export default function extensionRoot(homeDir = os.homedir()) {
  return `${configRoot(homeDir)}/extensions`;
}
