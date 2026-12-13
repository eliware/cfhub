export default function permissionNames(details) {
  return [
    ...new Set(
      (details?.result?.policies || [])
        .filter((policy) => policy.effect !== "deny")
        .flatMap((policy) => policy.permission_groups || [])
        .map((group) => group.name)
        .filter(Boolean),
    ),
  ].sort();
}

export { default as summarizePermissions } from "./permission-summary/summary.mjs";
