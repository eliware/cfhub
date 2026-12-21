import { PassThrough } from "node:stream";
import promptLine from "../../../src/handlers/auth/prompts.mjs";

test("line prompt trims input", async () => {
  const input = new PassThrough();
  const output = new PassThrough();
  const result = promptLine("Account: ", input, output);
  input.end(" account-1 \n");
  await expect(result).resolves.toBe("account-1");
});
