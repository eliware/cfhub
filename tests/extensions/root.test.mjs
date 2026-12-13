import extensionRoot from "../../src/extensions/root.mjs";
test("builds the extension folder path", () =>
  expect(extensionRoot("home")).toBe("home/.config/cfhub/extensions"));
