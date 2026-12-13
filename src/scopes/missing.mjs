import requiredScopes from "../scopes.mjs";

export default function missingScopes(resource, action, granted, options) {
  const required = requiredScopes(resource, action, options);
  if (!required.length || !granted) return [];
  const available = new Set(granted);
  return required.filter((scope) => !available.has(scope));
}
