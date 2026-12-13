import getZoneId from "../../../src/handlers/identifiers/zone.mjs";

test("reads the zone ID from options", () => {
  expect(getZoneId({ "zone-id": "zone-1" })).toBe("zone-1");
});
