export default function summarizePermissions(permissions = []) {
  const summary = { total: permissions.length, read: 0, write: 0, other: 0 };
  for (const permission of permissions) {
    if (/\b(read|view|list)\b/i.test(permission)) summary.read++;
    else if (/\b(write|edit|create|delete|purge|manage)\b/i.test(permission)) summary.write++;
    else summary.other++;
  }
  return summary;
}
