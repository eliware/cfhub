import writeSettings from "../../src/settings/write.mjs";

test("writes settings to the configured location", () => {
  const written = [];
  const fsImpl = {
    mkdirSync() {},
    writeFileSync: (name, value) => written.push([name, value]),
  };
  writeSettings({ pager: "less" }, "test-home", fsImpl);
  expect(written[0][0]).toBe("test-home/.config/cfhub/config.json");
  expect(JSON.parse(written[0][1])).toEqual({ pager: "less" });
});
