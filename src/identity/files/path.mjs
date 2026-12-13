import os from "node:os";
import configRoot from "../../config.mjs";

export default function credentialsPath(homeDir = os.homedir()) {
  return `${configRoot(homeDir)}/credentials.json`;
}
