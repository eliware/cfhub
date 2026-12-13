import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import extensionRoot from "../extensions.mjs";
import importExtensionModule from "./import-module.mjs";
function isSafeExtensionName(name) {
  return typeof name === "string" && ![".", ".."].includes(name) && !/[\\/]/.test(name);
}
function isSafeExtensionCommandPath(commandPath) {
  if (typeof commandPath !== "string" || !commandPath.trim() || path.isAbsolute(commandPath))
    return false;
  return !commandPath.replaceAll("\\", "/").split("/").includes("..");
}
export default async function loadExtensionCommand(
  manifest,
  command,
  homeDir = os.homedir(),
  loadModule = importExtensionModule,
) {
  const relative = manifest.commands[command];
  if (!relative) return null;
  if (!isSafeExtensionName(manifest.name) || !isSafeExtensionCommandPath(relative))
    throw new Error(`Unsafe extension command path: ${command}`);
  const extensionDir = path.resolve(extensionRoot(homeDir), manifest.name);
  const modulePath = path.resolve(extensionDir, relative);
  const withinExtension = path.relative(extensionDir, modulePath);
  if (!withinExtension || withinExtension === ".." || withinExtension.startsWith(`..${path.sep}`))
    throw new Error(`Unsafe extension command path: ${command}`);
  const module = await loadModule(pathToFileURL(modulePath).href);
  return module.default || module.run || module.handler || null;
}
