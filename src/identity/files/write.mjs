import ensurePrivateDirectory, { parentDirectory } from "../../filesystem-paths.mjs";
import replaceJsonFile from "../../atomic-json-file.mjs";
import credentialsPath from "./path.mjs";

export default function writeCredentialFile(profile, value, fsImpl, homeDir) {
  try {
    const path = credentialsPath(homeDir);
    ensurePrivateDirectory(parentDirectory(path), fsImpl);
    let data = {};
    if (fsImpl.existsSync(path)) data = JSON.parse(fsImpl.readFileSync(path, "utf8"));
    data[profile] = value;
    replaceJsonFile(path, data, fsImpl);
    return true;
  } catch {
    return false;
  }
}
