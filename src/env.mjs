import * as fs from "node:fs";
import os from "node:os";
import loadEnvFile from "./env/file-loader.mjs";

export { default as loadEnvFile } from "./env/file-loader.mjs";

export default function loadUserEnv(homeDir = os.homedir(), env = process.env, fsImpl = fs) {
  return loadEnvFile(`${homeDir}/.cfhub`, env, fsImpl);
}
export { default as loadProjectEnv } from "./env/project.mjs";
export { default as requireEnv } from "./env/require.mjs";
