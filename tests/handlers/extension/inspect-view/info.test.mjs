import { jest } from "@jest/globals";
import outputExtensionInfo from "../../../../src/handlers/extension/inspect-view/info.mjs";

test("outputs extension information as JSON", () => {
  const toJsonOutput = jest.fn();
  const manifest = { name: "sample", version: "1.0.0" };
  outputExtensionInfo({ manifest, outputJson: true, toJsonOutput });
  expect(toJsonOutput).toHaveBeenCalledWith(manifest);
});
