import requiredScopes from "./scopes.mjs";

const aliases = new Map([
  ["zone", "Zone"],
  ["dns", "DNS"],
  ["zone-settings", "Zone Settings"],
  ["account-rulesets", "Account Rulesets"],
  ["account-rule-lists", "Account Rule Lists"],
  ["ssl-and-certificates", "SSL and Certificates"],
  ["zone-waf", "Zone WAF"],
  ["load-balancing-monitors-and-pools", "Load Balancing Monitors and Pools"],
  ["account-settings", "Account Settings"],
  ["argotunnel", "Argo Tunnel"],
  ["workers-scripts", "Workers Scripts"],
  ["workers-r2", "Workers R2"],
  ["healthcheck", "Healthcheck"],
  ["ai", "AI"],
]);

import apiRequestScope from "./api-permissions/request-scope.mjs";

function permissionName(scope) {
  const [name, mode] = scope.split(".");
  const label =
    aliases.get(name) ||
    name.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  if (mode === "purge") return `${label} Purge`;
  return `${label} ${mode === "write" ? "Write" : "Read"}`;
}

export default function requiredApiPermissions(resource, action, options) {
  if (resource === "api") {
    const scope = apiRequestScope(action, options?.method || "GET", options?.dryRun);
    return scope ? [permissionName(scope)] : [];
  }
  return requiredScopes(resource, action, options).map(permissionName);
}

export { default as missingApiPermissions } from "./api-permissions/missing.mjs";
