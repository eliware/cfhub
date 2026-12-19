import { spawn } from "node:child_process";
export default function openBrowser(url, options, spawnImpl = spawn) {
  const { platform = process.platform, spawnImpl: configuredSpawnImpl = spawnImpl } = options ?? {};
  const command =
    platform === "darwin" ? "open" : platform === "win32" ? "rundll32.exe" : "xdg-open";
  const args = platform === "win32" ? ["url.dll,FileProtocolHandler", url] : [url];
  const child = configuredSpawnImpl(command, args, {
    detached: true,
    stdio: "ignore",
    shell: false,
  });
  child.unref();
  return child;
}
