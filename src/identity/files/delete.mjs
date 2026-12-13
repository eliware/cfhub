import replaceJsonFile from "../../atomic-json-file.mjs";
import credentialsPath from "./path.mjs";

export default function deleteCredentialFile(profile, fsImpl, homeDir) {
  try {
    const path = credentialsPath(homeDir);
    if (!fsImpl.existsSync(path)) return false;
    const data = JSON.parse(fsImpl.readFileSync(path, "utf8"));
    if (!data || !Object.hasOwn(data, profile)) return false;
    delete data[profile];
    replaceJsonFile(path, data, fsImpl);
    return true;
  } catch {
    return false;
  }
}
