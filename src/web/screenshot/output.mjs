import { dirname, resolve } from "node:path";
export default async function prepareScreenshotOutput(output, makeDirectory) {
  const target = resolve(output);
  await makeDirectory(dirname(target), { recursive: true });
  return target;
}
