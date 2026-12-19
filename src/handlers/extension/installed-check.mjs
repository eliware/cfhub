export default function inspectInstalledExtension(destination, fsImpl) {
  try {
    return fsImpl.lstatSync(destination).isSymbolicLink() ? "link" : "installed";
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return "missing";
  }
}
