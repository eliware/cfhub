import writeProfiles from "../../../src/profile/store/write.mjs";

test("writes profile data", () => {
  const written = [];
  const fsImpl = {
    mkdirSync() {},
    writeFileSync: (name, value) => written.push([name, value]),
  };
  writeProfiles({ active: null, profiles: {} }, "test-home", fsImpl);
  expect(written[0][0]).toContain("profiles.json");
});
