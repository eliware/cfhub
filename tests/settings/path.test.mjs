import settingsPath from "../../src/settings/path.mjs";

test("resolves the settings file under the configuration folder", () => {
  expect(settingsPath("test-home")).toBe("test-home/.config/cfhub/config.json");
});
