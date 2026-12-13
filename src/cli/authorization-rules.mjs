export default function managesCredentials(resource, action) {
  return (
    (resource === "auth" && ["login", "logout", "list", "switch"].includes(action)) ||
    (resource === "oauth" && ["login", "logout", "list", "switch"].includes(action))
  );
}

export { default as missingScopeMessage } from "./authorization-rules/missing/scope-message.mjs";
export { default as missingApiPermissionMessage } from "./authorization-rules/missing/api-permission-message.mjs";
