import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import * as fs from "node:fs";
import hasNoExtensionSymlinks from "../handlers/extension/source/symlinks.mjs";
import extensionRoot from "../extensions.mjs";
import importExtensionModule from "./import-module.mjs";
import isSafeExtensionName from "./path-policy/name.mjs";
import isSafeExtensionCommandPath from "./path-policy/command.mjs";
export default async function loadExtensionCommand(
  manifest,
  command,
  homeDir = os.homedir(),
  loadModule = importExtensionModule,
  fsImpl = fs,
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
  if (!hasNoExtensionSymlinks(extensionDir, fsImpl))
    throw new Error(`Unsafe extension command path: ${command}`);
  const module = await loadModule(pathToFileURL(modulePath).href);
  return module.default || module.run || module.handler || null;
}
