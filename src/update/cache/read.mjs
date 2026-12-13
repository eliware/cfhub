export default function readUpdateCache(path, fsImpl) {
  try {
    if (fsImpl.existsSync(path)) return JSON.parse(fsImpl.readFileSync(path, "utf8"));
  } catch {}
  return {};
}
