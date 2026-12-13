import requireEnv from "../../src/env/require.mjs";

test("requires a named environment value", () => {
  expect(requireEnv("TOKEN", { TOKEN: "ok" })).toBe("ok");
});
