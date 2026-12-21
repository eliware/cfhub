const writeMethods = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export default function apiRequestScope(path, method, dryRun) {
  if (typeof path !== "string") return null;
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(path.split(/[?#]/, 1)[0]);
  } catch {
    return null;
  }
  const segments = decodedPath.split("/").filter(Boolean);
  const requestMethod = String(method).toUpperCase();
  if (!segments.length || !["GET", ...writeMethods].includes(requestMethod)) return null;
  const mode = dryRun || requestMethod === "GET" ? "read" : "write";
  const [root, , section, subSection] = segments;
  if (root === "zones") {
    if (segments.length === 1 || segments.length === 2) return `zone.${mode}`;
    if (section === "dns_records") return `dns.${mode}`;
    if (section === "settings") return `zone-settings.${mode}`;
    if (["ssl", "certificates"].includes(section)) return `ssl-and-certificates.${mode}`;
    if (["rulesets", "firewall", "filters"].includes(section)) return `zone-waf.${mode}`;
    if (["load_balancers", "pools", "monitors"].includes(section))
      return `load-balancing-monitors-and-pools.${mode}`;
    if (section === "healthchecks") return `healthcheck.${mode}`;
    if (section === "purge_cache") return requestMethod === "POST" ? "cache.purge" : null;
    return null;
  }
  if (root !== "accounts") return null;
  if (segments.length <= 2) return `account-settings.${mode}`;
  if (section === "rules" && subSection === "lists") return `account-rule-lists.${mode}`;
  if (section === "rulesets") return `account-rulesets.${mode}`;
  if (section === "cfd_tunnel") return `argotunnel.${mode}`;
  const scopes = {
    workers: "workers-scripts",
    pages: "page",
    r2: "workers-r2",
    d1: "d1",
    queues: "queues",
    stream: "stream",
    images: "images",
    ai: "ai",
    access: "access",
    audit_logs: "account-settings",
  };
  const scope = Object.hasOwn(scopes, section) ? scopes[section] : null;
  return scope ? `${scope}.${mode}` : null;
}
