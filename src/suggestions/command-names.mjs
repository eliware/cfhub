import commandNames from "./catalog.mjs";

export default function commandNamesFor(resource) {
  return commandNames[resource] || [];
}
