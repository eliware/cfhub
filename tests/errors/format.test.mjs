import formatCloudflareError from "../../src/errors/format.mjs";

test("formats Cloudflare authorization errors", () => {
  expect(formatCloudflareError({ status: 403 }, { resource: "zones", action: "list" })).toContain(
    "Cloudflare denied zones list",
  );
});
