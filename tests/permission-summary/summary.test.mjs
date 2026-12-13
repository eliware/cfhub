import summarizePermissions from "../../src/permission-summary/summary.mjs";

test("counts read and write permissions", () => {
  expect(summarizePermissions(["zone:read", "dns:manage"])).toEqual({
    total: 2,
    read: 1,
    write: 1,
    other: 0,
  });
});
