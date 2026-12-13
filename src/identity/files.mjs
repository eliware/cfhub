import credentialsPath from "./files/path.mjs";

export { default as credentialsPath } from "./files/path.mjs";

export default function readCredentialFile(profile, fsImpl, homeDir) {
  try {
    const path = credentialsPath(homeDir);
    if (!fsImpl.existsSync(path)) return null;
    const data = JSON.parse(fsImpl.readFileSync(path, "utf8"));
    return data?.[profile] || null;
  } catch {
    return null;
  }
}
export { default as writeCredentialFile } from "./files/write.mjs";
export { default as deleteCredentialFile } from "./files/delete.mjs";
