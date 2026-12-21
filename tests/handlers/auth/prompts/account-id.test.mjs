import { PassThrough } from "node:stream";
import defaultPromptAccountId from "../../../../src/handlers/auth/prompts/account-id.mjs";

test("account prompt uses the default process streams", async () => {
  const stdin = Object.getOwnPropertyDescriptor(process, "stdin");
  const stderr = Object.getOwnPropertyDescriptor(process, "stderr");
  const input = new PassThrough();
  const output = new PassThrough();
  Object.defineProperty(process, "stdin", { configurable: true, value: input });
  Object.defineProperty(process, "stderr", { configurable: true, value: output });
  try {
    const result = defaultPromptAccountId();
    input.end(" account-1 \n");
    await expect(result).resolves.toBe("account-1");
  } finally {
    Object.defineProperty(process, "stdin", stdin);
    Object.defineProperty(process, "stderr", stderr);
  }
});
