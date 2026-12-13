import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve, sep } from "node:path";
import os from "node:os";
import * as fs from "node:fs";
import loadEnvFile from "./file-loader.mjs";
import loadUserEnv from "../env.mjs";

export default function loadProjectEnv(
  projectRoot,
  env = process.env,
  fsImpl = fs,
  homeDir = os.homedir(),
) {
  loadUserEnv(homeDir, env, fsImpl);
  const rootUrl = pathToFileURL(`${resolve(projectRoot)}${sep}`);
  return loadEnvFile(fileURLToPath(new URL(".env", rootUrl)), env, fsImpl);
}
