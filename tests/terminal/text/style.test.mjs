import styleTerminalText from "../../../src/terminal/text/style.mjs";

test("fits plain terminal text", () => {
  expect(styleTerminalText("short")).toBe("short");
});
