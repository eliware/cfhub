import requiredApiPermissions from "../api-permissions.mjs";

export default function missingApiPermissions(resource, action, granted, options) {
  if (!granted) return [];
  const required = requiredApiPermissions(resource, action, options);
  if (resource === "api" && !required.length)
    return ["Cannot verify this API path and method against known permissions"];
  const available = new Set(granted.map((permission) => permission.toLowerCase()));
  return required.filter((permission) => !available.has(permission.toLowerCase()));
}
