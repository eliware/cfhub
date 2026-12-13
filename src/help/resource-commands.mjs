import actionCommandHelp from "./action/command/command.mjs";
export default function resourceCommandHelp(key) {
  const [resource, action] = key.split(" ");
  return actionCommandHelp(resource, action);
}
