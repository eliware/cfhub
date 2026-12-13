import { jest } from "@jest/globals";
import setZoneSetting from "../../../../src/handlers/zone/settings-api/set.mjs";

test("sets a zone setting through the modern API", async () => {
  const patch = jest.fn();
  await setZoneSetting({ patch }, "zone-1", "ssl", "on");
  expect(patch).toHaveBeenCalledWith("/zones/zone-1/settings/ssl", { body: { value: "on" } });
});
